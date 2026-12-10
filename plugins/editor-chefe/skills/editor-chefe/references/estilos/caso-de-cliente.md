# Caso de cliente

**Quando usar:** depoimento, caso de cliente ou conversa gravada (uma reunião, uma chamada de vídeo, uma entrevista), quando o dono quer contar o caso com começo forte: o vídeo abre repetindo o trecho mais forte da fala, com a frase do problema escrita em cima; logo depois, quem fala e o que faz; uma tarja de nome de telejornal; cartões com o que é dito, com lista que ganha o check ou o risco no instante de cada item. Tudo acelerado em 1,1x, com o tom da voz preservado.

**Fluxo da HyperFrames:** `talking-head-recut`, layout `split` (painel em cima, vídeo embaixo), no molde `estilos/caso-de-cliente.html`, que o `scripts/montar.mjs` preenche com a marca, a fala, os trechos e os cartões. Antes do corte, o `scripts/caso.mjs` monta um original novo com o gancho repetido no começo e a velocidade de 1,1x. Os cortes seguem as receitas `Hard cut` e `Trim in/out` da `hyperframes-core`.

## Desenho

- **Layout:** 1080x1920 dividido em duas partes. Em cima, 40% da tela (0 a 768 px), o fundo claro da marca com um toque da cor de destaque no canto, a assinatura a 296 px (abaixo do cabeçalho do Instagram) e, um de cada vez, a partir de 344 px, ocupando a largura toda: o gancho, a identidade e os cartões. Nenhum enfeite fixo na parte de cima: o que aparece ali é sempre ligado à fala. Embaixo, 60% da tela (768 a 1920 px), o vídeo em toda a largura, com uma linha na cor de destaque na emenda.
- **O gancho:** a frase do problema (até 70 caracteres, com uma palavra forte entre asteriscos, na cor de destaque) está na tela desde o primeiro quadro, por cima do trecho repetido, e sai quando o trecho acaba. Ela é a capa do Reel. Quem escreve a frase é o dono (ou o roteiro aprovado dele); se ele não tiver, sugira 3 com as palavras da fala e espere a escolha.
- **A identidade:** logo depois do gancho, um rótulo curto (até 32 caracteres, como "Advogada") e uma frase sobre quem fala (até 80 caracteres). Fica até o primeiro cartão, no máximo 5 s.
- **A tarja de nome:** sobre o vídeo, de 1330 a 1470 px, acima da legenda: uma faixa na cor de destaque, o nome numa caixa escura e, se houver, o cargo numa caixa clara embaixo. Nome e cargo na mesma largura; a faixa sobe e as duas caixas se abrem a partir dela, da esquerda para a direita (sem letra cortada na borda), e fica 4 s. Cargo, empresa ou qualquer título só se o dono confirmar; na dúvida, só o nome.
- **Os cartões:** brancos, na largura toda da parte de cima (952 px), com o título em 92 px (até 48 caracteres, a palavra forte na cor de destaque) e, se quiser, uma lista de 1 a 4 itens de até 32 caracteres. Cada item ganha o check (círculo na cor de destaque) ou o risco (círculo escuro, texto riscado e apagado) no instante em que é dito. O cartão sobe com um leve impulso e fica até o seguinte.
- **Sem ornamento:** o estilo não leva ícone nem desenho fixo de enfeite (as engrenagens da primeira versão saíram em 25/11/2026: num vídeo que não fala de processo, eram decoração sem contexto). Se a parte de cima pedir imagem, que seja a ilustração do assunto da fala, no nível da Cena ilustrada (`cena-ilustrada.md`), nunca um ícone decorativo.
- **A legenda:** a legenda corrida do Corte seco, sem caixa, dentro do vídeo, de 1500 a 1650 px; as palavras fortes dos cartões ganham o traço na cor de destaque quando são ditas (ou as de `"enfase"`).
- **Tipografia:** gancho, identidade, títulos e nome da tarja em `fontes.titulo`, peso 800; itens, rótulo, cargo e assinatura em `fontes.corpo`, peso 400.
- **Cores:** texto do painel e dos cartões no escuro da marca, com 4,6:1; palavra forte, check, risco, linha da emenda e faixa da tarja na cor de destaque, escurecida até 3,2:1 se for clara demais.

## Efeitos sonoros

- **Whoosh largo** na entrada da identidade e de cada cartão.
- **Whoosh curto** na entrada da tarja.
- **Clique discreto** em cada check ou risco, no instante em que o item é dito.

Os sons são os do `sons/manifest.json` do plugin, no mesmo nível por baixo da voz. Ligados por padrão, sem perguntar o tipo de vídeo; `"efeitos": false` no `escolhas.json` desliga.

## Como montar

1. **A fonte e a fala:** siga `audio-e-corte.md`, passos 1 e 2, com o `original.mp4`: a `fonte.mp4` e o `transcript.json` corrigido. Se a gravação tem mais de uma pessoa, confira os nomes na fala.
2. **O gancho falado:** leia a fala e escolha o trecho mais forte, de 2 a 6 segundos: a dor, a virada ou o resultado, numa frase inteira que se entende sozinha. Mostre ao dono o trecho e a frase do problema que vai por cima, e espere o ok. O início é o `start` da primeira palavra do trecho e o fim é o `end` da última, no `transcript.json`.
3. **O original do caso:** `node "${CLAUDE_PLUGIN_ROOT}/scripts/caso.mjs" . --gancho <início>-<fim>` grava o `original-caso.mov` (o trecho repetido no começo e tudo em 1,1x, com o tom preservado), o `transcript.json` nos tempos dele (guarda o de antes em `transcript-antes-do-caso.json`) e o `caso.json`, com o fim do gancho. Para outra velocidade, `--velocidade 1.05` (de 1 a 1,25). Rodar de novo, com outro trecho, parte sempre do transcript de antes.
4. **De novo o fluxo normal, com o original do caso:** `audio-e-corte.md` a partir do passo 1, com `original-caso.mov` no lugar do `original.mp4` (com as mesmas opções de cor e ruído), o passo 1b com o id `caso-de-cliente`, o 3 (trechos, tomadas, vícios, só uma parte) e o 3b (dado pessoal). A transcrição não precisa ser refeita: o `caso.mjs` já deixou o `transcript.json` nos tempos novos.
5. **As fontes:** como manda `marca.md`.
6. **O escolhas.json:** os tempos (`"de"`) são segundos do `original-caso.mov`, tirados do `transcript.json` novo.

       {
         "estilo": "caso-de-cliente",
         "foco": "50% 40%",
         "gancho": { "texto": "A cláusula que define quanto você *paga*" },
         "identidade": { "rotulo": "Advogada", "frase": "Revisa contratos de pequenas empresas." },
         "tarja": { "nome": "Nome Exemplo", "cargo": "Advogada", "de": 4.0 },
         "cartoes": [
           { "de": 7.56, "titulo": "Parece *detalhe*", "lista": ["quanto você paga", "se precisar sair"] },
           { "de": 13.38, "titulo": "Antes de *assinar*", "lista": ["leia essa parte", "com calma"], "marca": "check" }
         ]
       }

   - `"gancho"`: o `"texto"` com uma palavra forte entre asteriscos. O fim sai do `caso.json`; sem ele (o dono não quis o trecho repetido), ponha `"ate"`, o segundo em que a frase sai.
   - `"identidade"` (opcional): `"rotulo"` e `"frase"`. Começa no fim do gancho e vai até o primeiro cartão, no máximo 5 s; `"de"` e `"ate"` mudam isso.
   - `"tarja"` (opcional): `"nome"`, `"de"` e, se o dono confirmou, `"cargo"`.
   - `"cartoes"`: como na Papelaria (o título e a lista com as palavras da fala daquele cartão, seguidas e na ordem; `"marca"` é `"check"` ou `"risco"`). O primeiro cartão entra depois da identidade (ou do gancho, sem ela): a ordem na parte de cima é gancho, identidade e cartões.
   - Valem também `"efeitos"`, `"aproximar"` e `"enfase"`, como nos outros estilos. Este estilo não leva `"capa"`: o gancho é a capa.
7. **Monte:** `node "${CLAUDE_PLUGIN_ROOT}/scripts/montar.mjs" .`. Ele para com erro em português se falta o gancho, se o primeiro cartão entra antes da identidade sair, se a tarja não tem nome ou entrada, e avisa o título ou item que não está na fala do cartão.
8. **Confira o rosto:** `hf snapshot . --at 5 --describe false`. A tarja e a legenda ficam abaixo do queixo; a conferência automática reprova a tarja ou a legenda em cima do rosto.

## Prévia, conferência e render

1. Prévia dos primeiros 10 segundos (edição de até 12 s: renderize inteira):

       sed 's/data-duration="[0-9.]*" data-width/data-duration="10" data-width/' index.html > previa.html
       HF_VIDEO_COVERAGE_THRESHOLD=0 hf render . -c previa.html -o previa.mp4
       rm previa.html

2. Ajuste pelo que o dono disser no `escolhas.json` ou no `transcript.json` e rode o `montar.mjs` de novo; não edite o `index.html` à mão. Trocar o trecho do gancho é rodar o passo 3 e o 4 de novo.
3. Antes do render final: `hf lint .` e `hf check . --strict`, os dois sem erro e sem aviso.
4. Render final: `hf render . -o "../prontos/<AAAA-MM-DD>-<nome curto>.mp4"`, depois as conferências de `entrega.md`.

## Cuidados

- **Fala de terceiro:** em conversa gravada, o que outra pessoa diz não vira cartão como se fosse do cliente. Número ou resultado falado e não conferido fica só na legenda, nunca em cartão, gancho ou tarja, até o dono confirmar.
- **Uso de imagem:** depoimento de cliente só se publica com a autorização de quem aparece. Lembre o dono disso na entrega.
- **Montagem honesta:** o trecho repetido no começo é a mesma fala que aparece depois, no lugar dela; nunca junte falas de momentos diferentes como se uma respondesse à outra.
- **Gravação de chamada de vídeo:** recorte a pessoa que fala antes (um `original.mp4` só com ela, em pé ou deitado); o enquadramento pelo rosto faz o resto.
- **Teste de referência:** 15 s de gravação com o gancho de 4 s viraram 15,9 s de edição em 1,1x, com 1 identidade, 1 tarja e 2 cartões; render em cerca de 30 s num Mac M1 Pro; áudio em -16,1 LUFS.
