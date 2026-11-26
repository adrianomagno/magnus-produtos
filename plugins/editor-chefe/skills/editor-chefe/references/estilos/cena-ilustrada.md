# Cena ilustrada

**Quando usar:** o dono gravou o vídeo e quer que o que ele fala vire cinema de animação: a tela dividida, com a pessoa grande embaixo e, em cima, uma cena ilustrada que mostra o que está sendo dito naquele trecho. Em um ou dois momentos, a cena toma a tela inteira no meio do vídeo e depois volta para a tela dividida, com o rosto. É o Motion dividido com outro nível de animação: no lugar das caixas, setas e ícones, cenas desenhadas para aquele vídeo, com luz, camadas, atmosfera e um momento que acontece no instante de uma palavra.

**O que este estilo é de verdade:** um processo de direção de arte, não um molde. Cada vídeo ganha as suas cenas, desenhadas por você do zero em HTML, SVG e CSS, animadas com GSAP. O exemplo do plugin (`estilos/exemplos/cena-contrato.html`, uma fala de 14 s sobre contrato em quatro cenas: a mão que assina e o carimbo de multa, a lupa sobre a letra miúda, a porta de saída presa por uma corrente em tela cheia, a caneta tampada e o check) mostra o processo aplicado; ele não é para repetir em todo vídeo. Copie dele o que serve: o palco com a faixa do meio, uma cena por trecho da fala, as camadas, o aleatório com semente fixa, a luz de recorte, a textura, o momento que cada cena prepara.

**Fluxo da HyperFrames:** o mesmo do Motion dividido: `talking-head-recut` no layout `split` (cena em cima, vídeo embaixo em toda a largura), com os cortes pelas receitas `Hard cut` e `Trim in/out` da `hyperframes-core`, e a animação das cenas pela `hyperframes-animation`. O molde `estilos/cena-ilustrada.html` põe a sua cena no quadro de cima, cuida da troca entre as cenas e da ida e volta da tela cheia, e põe por cima a legenda dos estilos divididos; o `scripts/montar.mjs` prende cada cena ao tempo da fala.

## Desenho

- **Layout:** igual ao Motion dividido. Em cima, 40% da tela (0 a 768 px), o quadro da cena; embaixo, 60% (768 a 1920 px), o vídeo em toda a largura, 1080x1152; na emenda, um filete de 6 px na cor de destaque.
- **O palco:** cada cena é desenhada num palco de 1080x1920 (o tamanho da tela). Na tela dividida, o quadro mostra só a faixa do meio do palco, de 576 a 1344 (o `D.banda` vale 576). Ponha o herói da cena de 800 a 1330 na altura do palco: acima de 796 fica embaixo do cabeçalho do Instagram. Cena que nunca vai para tela cheia pode desenhar só a faixa do meio (o resto do palco nunca aparece).
- **Tela cheia:** a cena com `"cheia": true` ocupa a tela inteira. O quadro cresce de 768 px até 1920 px em 15 quadros (ease-in-out), começando 0,25 s antes da primeira palavra dela, e o palco desce para mostrar tudo; a emenda some e um véu escuro sobe embaixo, para a legenda. Na cena seguinte que não é cheia, o quadro volta para a faixa de cima em 14 quadros. Desenhe a cena cheia no palco inteiro: o chão ou o fundo escuro na faixa da legenda (1500 a 1650) e nada importante no quinto de baixo nem na faixa da direita, onde ficam os botões do Instagram. Use em 1 ou 2 momentos do vídeo, de até 6 s cada: o rosto do dono é o que segura quem assiste.
- **Troca de cena:** a cena seguinte entra numa cortina da direita para a esquerda (12 quadros, ease-in-out), começando 6 quadros antes da primeira palavra dela. A cena cheia entra num corte, no instante em que o quadro começa a crescer; a cena que vem depois dela entra quando o quadro termina de voltar. Cada cena aproxima 4% enquanto está na tela (a câmera lenta, que o molde já faz).
- **Legenda:** a dos estilos divididos (a do Motion dividido): linhas de até 5 palavras, em `fontes.titulo`, peso 800, 66 px, no claro da marca com contorno e sombra, de 1500 a 1650 px, sem caixa. A palavra do momento de cada cena ganha o traço de 8 px na cor de destaque no instante em que é dita; `"enfase"` no `escolhas.json` troca essas palavras, como no Motion dividido.
- **Cores:** as da cena ficam na própria cena (paleta com função, no briefing). O filete da emenda na cor de destaque, clareada até 3,2:1 quando a marca é escura demais. Na cena, use `var(--destaque)` para o que importa no momento e `var(--fonte-titulo)` e `var(--fonte-corpo)` para qualquer letra desenhada.

## O processo (siga na ordem, sem pular)

### 1. Divida a fala em cenas e escreva o briefing de diretor, antes de desenhar

Leia o `transcript.json` corrigido e divida a fala em cenas, uma a cada 1,5 a 5 s de edição, cada uma mostrando o que é dito naquele trecho (a cena ilustra a fala, não decora). Escolha a palavra do momento de cada cena e, se uma passagem pede espaço (a virada, a consequência, o clímax), marque essa cena como cheia. Escreva para você mesmo, numa nota na pasta do vídeo (`briefing.md`), estes campos preenchidos. Descrição diz o que aparece; direção diz como cada coisa entra, quanto tempo leva e qual é o momento que importa.

| Campo | O que precisa ter |
|---|---|
| Ideia em 1 frase | o que a pessoa tem que sentir ou entender, tirado da fala do dono |
| As cenas | para cada trecho da fala: o que a cena mostra, a palavra do momento, as batidas e se é cheia |
| Estilo | um da lista abaixo, com a referência que ele evoca, e por que ele serve a estas cenas (e o que os outros perderiam). Um estilo para o vídeo inteiro: as cenas são o mesmo mundo |
| Paleta com função | até 5 cores, cada uma com um trabalho: fundo, luz principal, luz de recorte, sombra, e uma só para o momento. A cor de destaque da marca (`marca.json`) entra no que importa; as outras saem da atmosfera, puxadas para a marca |
| Momento de cada cena | o que acontece e em qual palavra; tudo antes prepara esse instante, tudo depois reage e assenta |
| Composição e câmera | herói num terço, o terço vazio é decisão; o herói na faixa do meio do palco; o que a câmera faz |
| Camadas | de 3 a 4 planos com parallax (frente 100%, meio 30 a 40%, fundo 10 a 20%) |
| Luz | principal (de onde vem, quente ou fria) e de recorte, a borda de luz que separa o herói do fundo |
| Atmosfera e textura | o que há no ar (poeira, vapor, neblina, chuva) e na superfície (pincelada, grão, papel) |
| Ação secundária | 2 a 4 coisas pequenas que vivem sozinhas (vapor, poeira, luz que pisca) e as que acontecem nas batidas da fala |
| O que não queremos | ex.: ícone solto sem relação com a fala, tudo centralizado e simétrico, fundo liso, movimento linear, fade de entrada |

**Estilos com nome** (cite o nome e a referência): flat vetorial (Kurzgesagt), collage explainer (explainers da Vox), isométrico (Monument Valley), 2D cel pintado à mão (Studio Ghibli), painterly 2.5D (Arcane), ilustração editorial de revista, recorte de papel (colagens do Monty Python), line art de traço único (La Linea), quadrinho com retícula (Aranhaverso). Estilo nenhum passa por cima da marca do dono.

### 2. Três quadros de estilo PARADOS, e esperar a escolha do dono

Quadro de estilo é uma cena parada no momento principal do vídeo (o da cena cheia, se houver). Ajustar imagem parada é rápido; ajustar animação pronta é refazer o movimento.

1. Desenhe as cenas em `cena.html` com as três variantes no mesmo arquivo, escolhidas por `D.variante` (como no exemplo):
   - **A, fiel:** o caminho mais fiel ao briefing.
   - **B, outra paleta e outra luz:** mesma composição, outra temperatura.
   - **C, outra composição:** outro enquadramento, herói em outro lugar.
2. Para cada uma, ponha `"variante": "A"` (depois `"B"`, `"C"`) no `escolhas.json`, monte e fotografe o instante do momento principal (o `momento.t` da cena no `index.html`, mais 0,25 s):

       node "${CLAUDE_PLUGIN_ROOT}/scripts/montar.mjs" .
       hf snapshot . -o quadros/A --at <instante> --no-end --describe false

3. Mostre os três ao dono, cada um com 2 linhas: a decisão de estilo e o que ela sacrifica. **Pare e espere a escolha.** Se nenhum servir, pergunte o que ele gostou em cada um e monte a mistura, não mais três parecidos.

### 3. Só então animar, com regras de número

Base: 30 quadros por segundo, 1 quadro = 0,033 s. Pense em quadros, não em "rápido" ou "suave". O nível de animação é o que separa este estilo do Motion dividido: cada cena tem preparo, momento, reação e ação secundária.

- **Nada linear:** entrada em `power3.out`, saída em `power2.in`, mudança de lugar em `power2.inOut`. Declare sempre o `ease` (sem ele, o GSAP usa um fraco demais). Exceção física: queda em velocidade constante (chuva, engrenagem em regime), com um comentário dizendo por quê.
- **Antecipação:** antes de crescer, cair ou virar, recua 8% (ou 3 graus) em 4 quadros.
- **Overshoot:** passa 10 a 12% e assenta em 8 a 10 quadros (`back.out(1.7)` passa 10%).
- **Follow-through:** quando a peça principal para, as partes soltas continuam 3 quadros a mais (a etiqueta acompanha o cadeado).
- **Sem mudança em 1 quadro:** clarão e troca de luz sobem em pelo menos 6 quadros e descem em pelo menos 8.
- **O momento que a cena prepara:** antes dele, a cena muda um pouco (escurece 20% em 8 quadros); no instante, tudo que ele toca reage junto; 6 quadros depois, o herói reage.
- **Hold:** depois que tudo assenta, a cena fica parada (só respirando) até a troca; com a fala corrida, o hold é o que sobra até a próxima cena, então ponha o momento antes do fim do trecho.
- **Hierarquia:** uma coisa principal por vez; nos 15 quadros do momento, nada compete com ele.
- **Câmera:** o molde já aproxima 4% cada cena; faça o parallax das camadas por dentro.
- **Aleatório com semente fixa:** nada de `Math.random()` (o montador recusa); use o gerador com semente do exemplo, para cada render sair igual.
- **Gire e mova o grupo de fora:** elemento com `transform="rotate(...)"` no SVG não leva animação de posição (o GSAP troca o giro); ponha o giro num grupo de dentro e anime o de fora. Para girar em volta de um ponto, use `svgOrigin` só em elemento que não está dentro de grupo animado; dentro dele, use `transformOrigin`.

### 4. Autocrítica antes de mostrar, com nota

1. Tire 12 quadros dos momentos-chave (o começo, o momento de cada cena, a ida e a volta da tela cheia, o fim), sem render:

       hf snapshot . -o folha --at 0.3,1.6,...,<fim - 0.4> --no-end --describe false
       ffmpeg -pattern_type glob -i 'folha/frame-*.png' -vf "scale=360:-1,tile=4x3" -frames:v 1 folha.png

2. Olhe a folha e dê nota de 0 a 10, com uma frase de motivo, em: **a cena ilustra a fala** (quem vê a cena sem som entende o assunto do trecho?), **composição**, **luz**, **atmosfera**, **textura**, **hierarquia**, **timing**, **easing** e **legibilidade** da legenda.
3. **Nota abaixo de 8 em qualquer item: refaça antes de mostrar.** Escreva três listas (manter, descartar, refinar com número: quadros, porcentagem, pixels, cor em hexadecimal), aplique só a lista de refinar e gere a folha de novo. Guarde cada versão numerada (`cena-v1.html`, `cena-v2.html`), nunca sobrescrevendo a anterior.
4. Mostre ao dono a folha e a prévia com as notas. A crítica dele vira as mesmas três listas antes de mexer; pedido vago ("mais vida", "mais suave") vira termo e número, confirmado com ele antes.

## O contrato da cena com o molde

A cena é um arquivo HTML (`cena.html` na pasta do vídeo, ou outro nome em `"cena"` no `escolhas.json`) com `<style>`, o desenho e um `<script>` que define:

    window.EditorChefeCena = (tl, D, EC) => {
      // põe a animação de cada cena na linha do tempo tl, presa ao tempo da fala
    };

- **Uma `<div id="cena-N">` por cena** (`cena-1`, `cena-2`...), na ordem do `escolhas.json`, cada uma com o seu SVG de 1080x1920 (`viewBox="0 0 1080 1920"`). O molde mostra a primeira desde o quadro 0, faz a troca para a seguinte e esconde a anterior; você anima o que acontece dentro de cada uma.
- `D.cenas[i]`: `ini` e `fim` (na edição), `cheia`, `momento.t` e `batidas[].t`. `D.fala`: `[texto, início, fim]` de cada palavra, na edição. `D.fim`: a duração do vídeo. `D.banda`: 576. `D.variante`: a variante do quadro de estilo.
- Todo elemento visível tem `id` legível (a pessoa ajusta pela tela do Studio).
- O montador recusa a cena que usa `Math.random`, puxa arquivo da internet (`src`, `href`, `url()` ou `@import` com endereço) ou leva vídeo, áudio ou iframe. O script vai para `cena.js`, os comentários HTML ficam fora do vídeo e cada cena vira uma linha só, para o `index.html` caber no limite da HyperFrames.
- O primeiro quadro é a capa do Reel: a primeira cena começa acesa, sem fade de entrada do preto.
- Não mexa em `#quadro-cena` nem em `#cena`: o tamanho do quadro e a descida do palco são do molde.

## Efeitos sonoros

- **Whoosh largo** em cada troca de cena (a primeira já está na tela).
- **Impacto suave** no momento de cada cena.
- **Clique discreto** em cada batida.

Os sons e o volume são os do Motion dividido (`sons/manifest.json`, todos no mesmo nível, por baixo da voz; dois efeitos a menos de 0,5 s um do outro: fica o mais forte). Ligados por padrão; `"efeitos": false` no `escolhas.json` desliga neste vídeo.

## Como montar

1. Siga `audio-e-corte.md` até ter, na pasta do vídeo, `fonte.mp4`, `transcript.json` corrigido, `trechos.json` e o `rosto.json` (passo 1b, com o estilo `cena-ilustrada`).
2. Baixe as fontes como manda `marca.md`; este estilo usa a `fontes.titulo` (a legenda) e a `fontes.corpo`.
3. Divida a fala em cenas e escreva o briefing; desenhe os três quadros de estilo (seções 1 e 2). Espere a escolha do dono.
4. Escreva o `escolhas.json`:

       {
         "estilo": "cena-ilustrada",
         "foco": "50% 25%",
         "cena": "cena.html",
         "variante": "A",
         "cenas": [
           { "de": 0.16, "momento": "multa.", "batidas": ["assina", "cláusula"] },
           { "de": 4.64, "momento": "detalhe," },
           { "de": 6.4, "cheia": true, "momento": "paga", "batidas": ["define", "sair."] },
           { "de": 10.72, "momento": "calma.", "batidas": ["assinar,", "leia"] }
         ]
       }

   - `"cenas"`: de 1 a 8, na ordem da fala. `"de"` é o segundo do vídeo original em que a cena começa (o `start` da primeira palavra dela no `transcript.json`); a cena fica até a próxima começar, e a primeira cobre desde o quadro 0. Cada uma fica 1,5 s ou mais na tela.
   - `"momento"`: a palavra da fala (até 3 seguidas, como no `transcript.json`) em que a cena acontece, dentro do trecho da cena. Ponha o começo da cena pelo menos 0,6 s antes dele, para ela ter tempo de preparar.
   - `"batidas"` (opcional): até 4 palavras da fala, na ordem, dentro da cena, em que ela faz uma ação secundária, com um clique.
   - `"cheia"` (opcional): `true` faz a cena tomar a tela inteira. Até 6 s; deixe ao menos uma cena na tela dividida.
   - `"foco"`, `"marca"`, `"efeitos"`, `"enfase"` e `"aproximar"`: como no Motion dividido. Este estilo não leva `"capa"`: a primeira cena já é a capa.
5. Monte: `node "${CLAUDE_PLUGIN_ROOT}/scripts/montar.mjs" .` grava `index.html`, `cena.js` e `comum.js` e copia os sons usados para `efeitos/`. O montador para com erro em português se falta a cena ou o momento, se a palavra não está no trecho da cena, se as cenas estão fora de ordem ou se uma fica menos de 1,5 s; e avisa a tela cheia longa demais.
6. Anime (seção 3), faça a folha com nota (seção 4) e só depois a prévia. Confira o rosto como no passo 5 do Motion dividido.

## Prévia, conferência e render

1. Prévia dos primeiros 10 segundos:

       sed 's/data-duration="[0-9.]*" data-width/data-duration="10" data-width/' index.html > previa.html
       HF_VIDEO_COVERAGE_THRESHOLD=0 hf render . -c previa.html -o previa.mp4
       rm previa.html

   Ajuste a cena em `cena.html` (uma versão nova numerada) e o tempo no `escolhas.json`, e monte de novo; não edite o `index.html` à mão.
2. Antes do render final: `hf lint .` e `hf check . --strict`, os dois sem erro e sem aviso.
3. Render final: `hf render . -o "../prontos/<AAAA-MM-DD>-<nome curto>.mp4"`, depois as conferências de `entrega.md`, mais: cada momento acontecendo na palavra dele, e a ida e a volta da tela cheia sem piscar o vídeo de baixo.

## Cuidados

- **A cena ilustra a fala:** cada cena mostra o que é dito naquele trecho. Objeto ou ícone que não tem relação com a fala (uma engrenagem num vídeo que não fala de processo, uma chuva que ninguém citou) é enfeite, e enfeite derruba o vídeo. Na dúvida, desenhe o objeto que a fala nomeia.
- **Palavras do dono, nunca inventadas:** letra desenhada na cena só com palavras da fala ("MULTA" no carimbo, quando a fala diz multa). Nada de promessa, número ou resultado que ele não disse. A letra desenhada passa pela conferência de contraste do `hf check` (3:1 ou mais contra o que está atrás): sobre papel claro, escureça a cor de destaque (`color-mix(in srgb, var(--destaque) 72%, #000)`, como no carimbo do exemplo).
- **Filtros pesam no render:** turbulência, desfoque e mistura de camadas deixam o render mais lento. Use o filtro onde ele aparece, não no quadro inteiro por hábito.
- **A cena é do dono:** nada de logo, personagem ou marca de terceiros desenhado na cena.
