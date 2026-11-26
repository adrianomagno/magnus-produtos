// Caso de cliente (estilo 14): repete no começo do vídeo o trecho mais forte da fala (o gancho falado) e acelera tudo em
// 1,1x com o tom da voz preservado. Grava um original novo, original-caso.mov, e o transcript.json nos tempos dele; dali
// em diante o fluxo é o de sempre (fonte, enquadramento, trechos, montar), com o original-caso.mov no lugar do original.
// Uso: node caso.mjs <pasta do vídeo> --gancho <início>-<fim> [--velocidade 1.1] [--original original.mp4]
//   <início>-<fim>: segundos do original (o start da primeira palavra e o end da última do gancho, no transcript.json)
// Guarda o transcript.json de antes em transcript-antes-do-caso.json e grava o caso.json ({ gancho, velocidade, fim_gancho }):
// o montar.mjs lê dali onde o gancho termina. Rodar de novo parte sempre do transcript de antes, nunca do já acelerado.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, copyFileSync, realpathSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ffmpeg = () => process.env.HYPERFRAMES_FFMPEG_PATH ?? "ffmpeg";
const TEMPO_MAX = 600000, RAMPA = 0.012; // rampa de volume em cada emenda, para não estalar
export const VELOCIDADE = 1.1;

// Palavras do transcript nos tempos do vídeo novo: as do gancho [a, b] repetidas no começo, depois todas, deslocadas pela
// duração do gancho; tudo dividido pela velocidade. Pura, para o teste.
export function tempos(palavras, a, b, v = VELOCIDADE) {
  const g = b - a, r = (x) => +(x / v).toFixed(3);
  const gancho = palavras.filter((p) => p.start >= a - 1e-6 && p.end <= b + 1e-6).map((p) => ({ ...p, start: r(p.start - a), end: r(p.end - a) }));
  if (!gancho.length) throw new Error(`caso: nenhuma palavra do transcript.json cabe inteira entre ${a} e ${b} s. Use o start da primeira palavra do gancho e o end da última.`);
  return { palavras: [...gancho, ...palavras.map((p) => ({ ...p, start: r(p.start + g), end: r(p.end + g) }))], fim: r(g) };
}

export function caso(pasta, { gancho, velocidade = VELOCIDADE, original = "original.mp4" }) {
  const m = /^(\d+(?:\.\d+)?)-(\d+(?:\.\d+)?)$/.exec(String(gancho ?? ""));
  if (!m || !(+m[2] - +m[1] >= 1.5)) throw new Error('caso: --gancho é "início-fim" em segundos do original, com 1,5 s ou mais, como --gancho 41.2-46.8.');
  if (!(velocidade >= 1 && velocidade <= 1.25)) throw new Error("caso: --velocidade vai de 1 a 1.25 (o padrão é 1.1).");
  const [a, b] = [+m[1], +m[2]], arq = join(pasta, original), antes = join(pasta, "transcript-antes-do-caso.json");
  if (!existsSync(arq)) throw new Error(`caso: não achei ${arq}.`);
  if (!existsSync(antes)) {
    if (!existsSync(join(pasta, "transcript.json"))) throw new Error("caso: falta o transcript.json corrigido (passo 2 de references/audio-e-corte.md).");
    copyFileSync(join(pasta, "transcript.json"), antes);
  }
  const t = tempos(JSON.parse(readFileSync(antes, "utf8")), a, b, velocidade);
  const f = `[0:v]trim=${a}:${b},setpts=PTS-STARTPTS[v1];[0:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,afade=t=in:d=${RAMPA},afade=t=out:st=${(b - a - RAMPA).toFixed(3)}:d=${RAMPA}[a1];` +
    `[0:v]setpts=PTS-STARTPTS[v2];[0:a]asetpts=PTS-STARTPTS,afade=t=in:d=${RAMPA}[a2];[v1][a1][v2][a2]concat=n=2:v=1:a=1[v][a];` +
    `[v]setpts=PTS/${velocidade}[vo];[a]atempo=${velocidade}[ao]`;
  const r = spawnSync(ffmpeg(), ["-v", "error", "-nostdin", "-y", "-i", arq, "-filter_complex", f, "-map", "[vo]", "-map", "[ao]", "-c:v", "libx264", "-crf", "16", "-preset", "medium",
    "-pix_fmt", "yuv420p", "-c:a", "pcm_s16le", "-ar", "48000", join(pasta, "original-caso.mov")], { encoding: "utf8", timeout: TEMPO_MAX });
  if (r.error || r.status !== 0) throw new Error(`caso: o ffmpeg falhou (${String(r.error?.message ?? r.stderr).trim().split("\n").pop()}).`);
  writeFileSync(join(pasta, "transcript.json"), JSON.stringify(t.palavras, null, 1));
  const info = { gancho: [a, b], velocidade, fim_gancho: t.fim };
  writeFileSync(join(pasta, "caso.json"), JSON.stringify(info, null, 1) + "\n");
  return info;
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), op = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
  try {
    const v = op("--velocidade"), r = caso(resolve(args[0] ?? "."), { gancho: op("--gancho"), velocidade: v ? +v : VELOCIDADE, original: op("--original") ?? "original.mp4" });
    console.log(`caso: original-caso.mov pronto (gancho de ${r.gancho[0]} a ${r.gancho[1]} s repetido no começo, ${r.velocidade}x; o gancho termina em ${r.fim_gancho} s). Siga com o original-caso.mov no lugar do original.`);
  } catch (e) { console.error(e.message); process.exit(1); }
}
