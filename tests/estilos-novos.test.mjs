// tests/estilos-novos.test.mjs: estilo 13 (Cena ilustrada, gravado, com a cena desenhada para o vídeo em cima e trechos em tela
// cheia) e estilo 14 (Caso de
// cliente, gravado, com gancho repetido, identidade, tarja e cartões com lista). Fala de exemplo neutra, marca de teste;
// precisa de ffmpeg e ffprobe no PATH (o prefixo do ambiente.sh resolve).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { montar } from '../plugins/editor-chefe/scripts/montar.mjs';
import { tempos, caso } from '../plugins/editor-chefe/scripts/caso.mjs';
import { zonas } from '../plugins/editor-chefe/scripts/conferir.mjs';
import { normalizar } from '../plugins/editor-chefe/scripts/ultimo-estilo.mjs';

const BIB_TESTE = mkdtempSync(join(tmpdir(), 'biblioteca-'));
process.env.EDITOR_CHEFE_BIBLIOTECA = BIB_TESTE;
const raiz = mkdtempSync(join(tmpdir(), 'estilos-novos-'));
test.after(() => { rmSync(BIB_TESTE, { recursive: true, force: true }); rmSync(raiz, { recursive: true, force: true }); });

const EC = createRequire(import.meta.url)('../plugins/editor-chefe/estilos/comum.js');
const MARCA = fileURLToPath(new URL('./marca-teste.json', import.meta.url));
const EXEMPLO = fileURLToPath(new URL('../plugins/editor-chefe/estilos/exemplos/cena-contrato.html', import.meta.url));
const VIDEO = fileURLToPath(new URL('./video-teste.mp4', import.meta.url));
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a]);

// Efeitos sintéticos no lugar do plugin hyperframes
const SFX = join(raiz, 'hf', 'skills', 'media-use', 'audio', 'assets', 'sfx');
mkdirSync(SFX, { recursive: true });
const SONS = { 'impact-bass-1': ['0.9*sin(2*PI*60*t)*exp(-3*t)', 2.12], click: ['0.8*sin(2*PI*2000*t)*exp(-60*t)', 0.37], pop: ['0.8*sin(2*PI*600*t)*exp(-25*t)', 0.72],
  ping: ['0.6*sin(2*PI*1500*t)*exp(-4*t)', 1.32], chime: ['0.5*(sin(2*PI*880*t)+sin(2*PI*1320*t))*exp(-1.5*t)', 2.5], 'whoosh-short': ['0.3*sin(2*PI*300*t)*exp(-5*t)', 0.57] };
for (const [k, [ex, d]] of Object.entries(SONS)) ff('-f', 'lavfi', '-i', `aevalsrc=${ex}:s=48000:d=${d}`, join(SFX, `${k}.wav`));
writeFileSync(join(SFX, 'manifest.json'), JSON.stringify(Object.fromEntries(Object.entries(SONS).map(([k, [, d]]) => [k, { file: `${k}.wav`, duration: d }]))));
process.env.HYPERFRAMES_PLUGIN_ROOT = join(raiz, 'hf');

// Fala de exemplo (negócio fictício), 0,3 s por palavra, pausa de 1 s depois de cada ponto
const fala = (texto) => {
  let t = 0.5;
  return texto.split(' ').map((w) => { const p = { text: w, start: +t.toFixed(3), end: +(t + 0.26).toFixed(3) }; t += /[.?!]$/.test(w) ? 1.3 : 0.3; return p; });
};
const TEXTO = 'Aqui na loja, todo cliente recebe resposta no mesmo dia. Se a dúvida chega de manhã, a solução sai antes do almoço. Estúdio Exemplo.';
const dados = (dir) => JSON.parse(/const D = (.*);\n/.exec(readFileSync(join(dir, 'index.html'), 'utf8'))[1]);

// ---------- estilo 13, Cena ilustrada ----------
const CORTE13 = { limiar: -38, duracao: 13, manter: [[0.44, 12.9]] };
const CENAS = [{ de: 0.5, momento: 'resposta', batidas: ['cliente'] }, { de: 4.5, cheia: true, momento: 'manhã,' }, { de: 6.9, momento: 'almoço.' }];
function cenaProjeto(extra = {}, cena = readFileSync(EXEMPLO, 'utf8')) {
  const dir = mkdtempSync(join(raiz, 'cena-'));
  mkdirSync(join(dir, 'fonts'));
  for (const f of ['Montserrat-800.woff2', 'Inter-400.woff2']) writeFileSync(join(dir, 'fonts', f), 'wOF2');
  writeFileSync(join(dir, 'fonte.mp4'), '');
  writeFileSync(join(dir, 'transcript.json'), JSON.stringify(fala(TEXTO)));
  writeFileSync(join(dir, 'trechos.json'), JSON.stringify(CORTE13));
  if (cena != null) writeFileSync(join(dir, 'cena.html'), cena);
  writeFileSync(join(dir, 'escolhas.json'), JSON.stringify({ estilo: 'cena-ilustrada', marca: MARCA, foco: '50% 40%', cenas: CENAS, ...extra }));
  return dir;
}

test('cena ilustrada: a cena fica em cima, na tela dividida, presa às cenas da fala; o script vai para cena.js e os comentários ficam fora', () => {
  const dir = cenaProjeto(), avisos = [], r = montar(dir, (m) => avisos.push(m));
  const html = readFileSync(join(dir, 'index.html'), 'utf8'), D = dados(dir);
  assert.ok(r.cena && !r.narrado);
  assert.deepEqual(avisos, []);
  assert.doesNotMatch(html, /\{\{[A-Z_]+\}\}/);
  assert.doesNotMatch(html, /<!--|Briefing de diretor/); // o briefing do exemplo não entra no vídeo
  assert.match(html, /<script src="cena\.js"><\/script>/);
  assert.match(html, /<div id="quadro-cena"/);
  assert.match(html, /<video id="trecho-1" class="trecho clip" src="fonte\.mp4"/); // com gravação: o vídeo embaixo
  assert.match(readFileSync(join(dir, 'cena.js'), 'utf8'), /window\.EditorChefeCena = \(tl, D, EC\) =>/);
  assert.ok(html.split('\n').length < 300, `${html.split('\n').length} linhas`); // a HyperFrames avisa acima de 300 linhas
  assert.equal(D.banda, 576);
  assert.deepEqual(D.cenas.map((c) => [c.ini, c.fim, c.cheia]), [[0, 4.067, false], [4.067, 6.467, true], [6.467, 12.466, false]]);
  assert.deepEqual(D.cenas.map((c) => c.momento.t), [1.867, 5.567, 7.367]);
  assert.deepEqual(D.cenas[0].batidas.map((b) => b.t), [1.267]);
  assert.deepEqual(D.fortes, [6, 15, 21]); // o traço da legenda na palavra do momento de cada cena
  assert.ok(zonas(html, 12.466).some((z) => z.nome === 'a legenda' && z.y0 === 1500));
  const sons = EC.efeitos('cena-ilustrada', D, [{ ini: 0, dur: 12.466, src: 0.433 }], 12.466).map((e) => e.som);
  assert.ok(sons.includes('impacto-suave') && sons.includes('whoosh-largo'), sons.join());
  // "enfase" troca as palavras do traço
  const outro = cenaProjeto({ enfase: ['dúvida'] });
  montar(outro, () => {});
  assert.deepEqual(dados(outro).fortes, [12]);
});

test('cena ilustrada: sem cena, sem cenas, momento fora da cena, aleatório solto, arquivo da internet ou vídeo dentro da cena param com mensagem em português', () => {
  const erro = (extra, cena) => { try { montar(cenaProjeto(extra, cena), () => {}); return ''; } catch (e) { return e.message; } };
  assert.match(erro({}, null), /falta a cena .*três quadros parados antes de animar.*cena-contrato\.html/);
  assert.match(erro({ cenas: undefined }), /pede "cenas"/);
  assert.match(erro({ cenas: [{ de: 0.5 }] }), /a cena 1 pede o "momento"/);
  assert.match(erro({ cenas: [{ de: 0.5, momento: 'almoço.' }, CENAS[1]] }), /"almoço\." \(momento da cena 1\) não foi achada na fala dessa cena/);
  assert.match(erro({ cenas: [{ de: 0.5, momento: 'resposta', batidas: ['dia.', 'cliente'] }] }), /"cliente" \(batidas da cena 1\) não foi achada na fala dessa cena, depois da anterior/);
  assert.match(erro({ cenas: [CENAS[0], { de: 4.5, momento: 'manhã,' }, { de: 5.5, momento: 'manhã,' }] }), /a cena 2 fica 1,0 s na tela/);
  assert.match(erro({ cenas: [CENAS[0], { de: 4.5, cheia: 'sim', momento: 'manhã,' }] }), /"cheia" é true/);
  assert.match(erro({ cenas: [CENAS[1], CENAS[0]] }), /na ordem da fala/);
  assert.match(erro({ capa: { estilo: 'faixa', texto: 'Um *teste*' } }), /na Cena ilustrada a cena de cima já é a capa/);
  const base = '<div id="cena-1"></div><script>window.EditorChefeCena = (tl, D) => {};</script>';
  assert.equal(erro({}, base), '');
  assert.match(erro({}, '<div></div>'), /precisa definir window\.EditorChefeCena/);
  assert.match(erro({}, base + '<script>const x = Math.random();</script>'), /semente fixa/);
  assert.match(erro({}, base + '<img src="https://exemplo.com/a.png">'), /arquivo da internet/);
  assert.match(erro({}, base + '<style>@import url(//exemplo.com/a.css);</style>'), /arquivo da internet/);
  assert.match(erro({}, base + '<video src="a.mp4"></video>'), /não leva vídeo, áudio nem iframe/);
  assert.match(erro({ variante: 'A B' }, base), /"variante" é um nome curto/);
});

test('cena ilustrada: avisa tela cheia longa demais, todas as cenas em tela cheia e o momento colado no começo da cena', () => {
  const avisos = (cenas) => { const a = []; montar(cenaProjeto({ cenas }), (m) => a.push(m)); return a.join('\n'); };
  assert.match(avisos([CENAS[0], { de: 4.5, cheia: true, momento: 'manhã,' }]), /a cena 2 fica 8,4 s em tela cheia; o rosto some por tempo demais/);
  assert.match(avisos([{ de: 0.5, cheia: true, momento: 'resposta' }]), /todas as cenas estão em tela cheia/);
  assert.match(avisos([CENAS[0], { de: 4.5, momento: 'Se' }]), /o momento da cena 2 \("Se"\) cai 0,0 s depois do começo dela/);
});

// ---------- estilo 14, Caso de cliente ----------
test('caso: o gancho repetido no começo e a fala inteira depois, tudo dividido pela velocidade', () => {
  const pal = fala('Primeiro a dor. Depois a virada forte. Fim.');
  const r = tempos(pal, 2.4, 3.56, 1.1);
  assert.deepEqual(r.palavras.slice(0, 3).map((p) => [p.text, p.start]), [['Depois', 0], ['a', 0.273], ['virada', 0.545]]);
  assert.equal(r.palavras.length, pal.length + 4);
  assert.equal(r.palavras[4].start, +((0.5 + 1.16) / 1.1).toFixed(3)); // "Primeiro", deslocado pela duração do gancho
  assert.equal(r.fim, +(1.16 / 1.1).toFixed(3));
  assert.throws(() => tempos(pal, 0, 0.3), /nenhuma palavra do transcript\.json cabe inteira/);
});

test('caso: grava o original com o gancho e em 1,1x, guarda o transcript de antes e o caso.json; rodar de novo parte do de antes', () => {
  const dir = mkdtempSync(join(raiz, 'caso-'));
  copyFileSync(VIDEO, join(dir, 'original.mp4'));
  const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', VIDEO], { encoding: 'utf8' });
  writeFileSync(join(dir, 'transcript.json'), JSON.stringify([{ text: 'um', start: 0.1, end: 0.5 }, { text: 'dois.', start: 0.6, end: 1.0 }, { text: 'três', start: 1.2, end: 1.7 }]));
  assert.throws(() => caso(dir, { gancho: '0.5-1' }), /com 1,5 s ou mais/);
  const r = caso(dir, { gancho: '0.1-1.7' });
  assert.deepEqual(r, { gancho: [0.1, 1.7], velocidade: 1.1, fim_gancho: 1.455 });
  const novo = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', join(dir, 'original-caso.mov')], { encoding: 'utf8' });
  assert.ok(Math.abs(novo - (dur + 1.6) / 1.1) < 0.1, `${novo}`);
  caso(dir, { gancho: '0.1-1.7' });
  assert.equal(JSON.parse(readFileSync(join(dir, 'transcript.json'), 'utf8')).length, 6); // não repetiu o gancho duas vezes
  assert.ok(existsSync(join(dir, 'transcript-antes-do-caso.json')));
});

const CORTE = { limiar: -38, duracao: 13, manter: [[0.44, 12.9]] };
function casoProjeto(extra = {}) {
  const dir = mkdtempSync(join(raiz, 'caso-montar-'));
  mkdirSync(join(dir, 'fonts'));
  for (const f of ['Montserrat-800.woff2', 'Inter-400.woff2']) writeFileSync(join(dir, 'fonts', f), 'wOF2');
  writeFileSync(join(dir, 'fonte.mp4'), '');
  writeFileSync(join(dir, 'transcript.json'), JSON.stringify(fala(TEXTO)));
  writeFileSync(join(dir, 'trechos.json'), JSON.stringify(CORTE));
  writeFileSync(join(dir, 'caso.json'), JSON.stringify({ gancho: [3.5, 6], velocidade: 1.1, fim_gancho: 2.4 }));
  writeFileSync(join(dir, 'escolhas.json'), JSON.stringify({
    estilo: 'caso-de-cliente', marca: MARCA, foco: '50% 40%', gancho: { texto: 'Resposta no *mesmo dia*' },
    identidade: { rotulo: 'Lojista', frase: 'Atende clientes no centro da cidade.' }, tarja: { nome: 'Nome Exemplo', de: 2.6 },
    cartoes: [{ de: 4.4, titulo: 'Se a *dúvida* chega', lista: ['de manhã', 'antes do almoço'] }], ...extra }));
  return dir;
}

test('caso de cliente: gancho até o fim do caso.json, identidade logo depois, tarja de 4 s com a faixa na conferência, cartão com lista e legenda corrida', () => {
  const dir = casoProjeto(), avisos = [];
  montar(dir, (m) => avisos.push(m));
  const html = readFileSync(join(dir, 'index.html'), 'utf8'), D = dados(dir);
  assert.doesNotMatch(html, /\{\{[A-Z_]+\}\}/);
  assert.deepEqual(avisos, []);
  assert.equal(D.gancho.texto, 'Resposta no *mesmo dia*');
  assert.ok(Math.abs(D.gancho.ate - 1.96) < 0.01, `${D.gancho.ate}`); // 2,4 s da fonte, menos o corte do começo
  assert.deepEqual([D.identidade.ini, D.identidade.fim], [D.gancho.ate, 3.967]); // o corte do começo arredonda para o quadro (0,433 s)
  assert.deepEqual(D.tarja, { nome: 'Nome Exemplo', cargo: '', ini: 2.167, fim: 6.167 });
  assert.deepEqual(D.cartoes, [{ de: 4.4, titulo: 'Se a *dúvida* chega', lista: ['de manhã', 'antes do almoço'], marca: 'check' }]);
  assert.ok(Array.isArray(D.fortes));
  assert.ok(zonas(html, 12.46).some((z) => z.nome === 'a tarja' && z.y0 === 1330));
  assert.ok(zonas(html, 12.46).some((z) => z.nome === 'a legenda'));
  const sons = EC.efeitos('caso-de-cliente', D, [{ ini: 0, dur: 12.46, src: 0.44 }], 12.46).map((e) => e.som);
  assert.ok(sons.includes('whoosh-largo') && sons.some((s) => ['tique', 'clique-suave'].includes(s)));
});

test('caso de cliente: o que falta ou sai da ordem para com mensagem em português', () => {
  const erro = (extra) => { try { montar(casoProjeto(extra), () => {}); return ''; } catch (e) { return e.message; } };
  assert.match(erro({ capa: { estilo: 'faixa', texto: 'Um *teste*' } }), /o "gancho" .* já faz o papel de capa/);
  assert.match(erro({ gancho: undefined }), /pede o "gancho"/);
  assert.match(erro({ gancho: { texto: 'Sem palavra forte' } }), /exatamente uma palavra forte/);
  assert.match(erro({ cartoes: [{ de: 3.0, titulo: 'Todo *cliente*' }] }), /a identidade fica menos de 1,5 s na tela/);
  assert.match(erro({ identidade: undefined, cartoes: [{ de: 2.2, titulo: 'Todo *cliente*' }] }), /o primeiro cartão entra em 1,8 s, antes de o gancho sair \(2,0 s\)/);
  assert.match(erro({ tarja: { nome: 'Nome Exemplo' } }), /a "tarja" pede "nome" e "de"/);
  assert.match(erro({ identidade: { rotulo: 'Lojista' } }), /a "identidade" pede "frase"/);
  assert.match(erro({ cartoes: [{ de: 4.4, titulo: 'Se a dúvida chega de manhã e a solução sai antes do almoço' }] }), /no Caso de cliente cabem até 48/);
  const sem = casoProjeto({ gancho: { texto: 'Um *teste*' } });
  rmSync(join(sem, 'caso.json'));
  assert.throws(() => montar(sem, () => {}), /rode o caso\.mjs .* ou ponha "ate"/);
});

test('último estilo: o Caso de cliente e a Cena ilustrada guardam os efeitos e o que vale para gravação, sem capa', () => {
  assert.deepEqual(normalizar({ estilo: 'caso-de-cliente', efeitos: true, capa: null, cor: null, ruido: false, aproximar: false }), { estilo: 'caso-de-cliente', efeitos: true, cor: null, ruido: false, aproximar: false });
  assert.deepEqual(normalizar({ estilo: 'cena-ilustrada', efeitos: true, capa: 'faixa', cor: null, ruido: true, aproximar: false }), { estilo: 'cena-ilustrada', efeitos: true, cor: null, ruido: true, aproximar: false });
});
