# Novidades do Editor Chefe

A versão mais nova fica no alto. Datas no formato ano-mês-dia.

## 0.12.0 (2026-12-10)

- **Zona segura do Instagram.** Depois de postado, o cabeçalho do Reels (nos 300 px de cima), o nome e a descrição (a partir de uns 1650 px) e os botões da direita cobriam parte dos cartões, das peças e das assinaturas. Agora nada começa acima de 300 px: a assinatura e os cartões dos estilos de tela dividida (Editorial claro dividido, Painel escuro dividido, Papelaria, Motion dividido, Caso de cliente) foram para baixo desse limite, e as peças e as frases dos Destaques tipográficos, a caixinha no alto e o texto da capa Faixa também.
- **Cartões um pouco menores nos estilos divididos.** O espaço útil da parte de cima ficou de 300 a 748 px; as letras dos cartões encolheram na medida (por exemplo, 84 para 70 px no Editorial claro dividido e 56 para 46 px no título do Motion dividido). A conferência automática da altura dos cartões usa a faixa nova.
- Regra escrita em `references/catalogo.md` (Zona segura do Instagram) para todo estilo novo.

## 0.11.1 (2026-11-26)

- **Vídeo de iPhone (HDR) no Windows.** O ffprobe do Windows devolve o formato de cor com uma vírgula no fim, e o Editor Chefe não reconhecia o HDR do iPhone: a fonte saía com a marcação de HDR e o render perdia legenda e capa. Agora ele reconhece o HDR com ou sem vírgula e converte para cor comum antes do render, sem precisar converter o vídeo à mão.
## 0.11.0 (2026-11-25)

- **Estilo 13, Cena ilustrada (com gravação).** A tela dividida do Motion dividido com outro nível de animação: a pessoa grande embaixo e, em cima, cenas ilustradas desenhadas para aquele vídeo, uma para cada trecho da fala, mostrando o que está sendo dito, em HTML, SVG e animação, sem gerador de imagem. Em um ou dois trechos, a cena toma a tela inteira no meio do vídeo (o quadro de cima cresce até a tela toda) e depois volta para o rosto. Cada cena tem um momento numa palavra da fala, com impacto, e batidas com ação secundária; a troca de cena é uma cortina e cada cena aproxima 4%. Legenda dos estilos divididos, com o traço na palavra do momento. O estilo é um processo de direção de arte: briefing de diretor com a divisão da fala em cenas, três quadros parados (o fiel, outra luz e outra composição) mostrados ao dono antes de animar, regras de movimento com número e autocrítica numa folha de 12 quadros com nota de 0 a 10, refazendo o que ficar abaixo de 8. O exemplo do plugin é uma fala sobre contrato em quatro cenas. O montador recusa a cena com aleatório sem semente, com arquivo da internet ou com vídeo e áudio dentro.
- **Estilo 14, Caso de cliente (com gravação).** Para depoimento, caso de cliente ou conversa gravada. O vídeo abre repetindo o trecho mais forte da fala, com a frase do problema escrita em cima (é a capa do Reel); logo depois, quem fala e o que faz; tarja de nome no estilo de telejornal sobre o vídeo; cartões na largura toda, com lista que ganha o check ou o risco no instante de cada item, sem ornamento fixo; a tarja abre o nome e o cargo na mesma largura, a partir da faixa. O script novo `caso.mjs` monta o original com o trecho repetido e tudo em 1,1x, com o tom da voz preservado, e deixa a transcrição nos tempos novos, sem transcrever de novo. A conferência automática olha também se a tarja cobre o rosto. Efeitos sonoros ligados, sem perguntar o tipo de vídeo.
- **Limite conhecido:** as amostras dos estilos 13 e 14 usam a personagem e a voz fictícias da galeria. A Cena ilustrada desenhada do zero por outro Claude, a partir só do arquivo do estilo, ainda não foi testada com gravação de dono de verdade.
- **Polimento de movimento nos moldes, com número.** Curva, tempo e ordem de entrada revistos em todos os estilos, contados em quadros de 30 por segundo; cores, layout, posições, tamanhos, área segura e conferência automática não mudaram, e a legenda e a palavra destacada continuam saindo no tempo da palavra.
- **Só o que importa ganha impulso.** Título de cartão, palavra-chave, número, peça e objeto passam do ponto de 10 a 12% e assentam em 8 a 10 quadros; antes, alguns passavam de 20% (o objeto e os ícones de aplicativo) e outros não tinham nenhum. As entradas comuns continuam suaves, sem impulso.
- **Antecipação na entrada principal.** O ápice da Palavra-chave, a primeira palavra-chave da frase grande nos Destaques tipográficos e o ápice do Motion narrado encolhem 8% em 4 quadros antes de crescer.
- **Nada muda em um quadro.** O pulso da primeira palavra do Motion narrado, que pulava de tamanho num quadro só, agora encolhe antes da palavra e cresce nela; o clarão do ápice da Palavra-chave (identidade forte) desce em 8 quadros; os trancos do selo, da marca da lista e da palavra do "Comenta" levam pelo menos 4 quadros.
- **Grupos sem metralhadora.** Itens que entram juntos (itens da lista do Motion dividido e da Papelaria, vagas do esquema, traços dos ícones, letras da legenda do Motion narrado) entram com intervalo variado de cerca de 3 quadros, em vez do mesmo intervalo em todos.
- **Movimento com intenção.** Mudança de lugar (a tarja da capa Faixa recolhendo, a barra do Motion narrado) em ease-in-out; saídas da capa mais curtas que a entrada; o papel da Papelaria, o objeto e o cartão do capítulo voando para o canto andam em arco; o marca-texto e o sublinhado entram logo depois da palavra, em 10 quadros; na Palavra-chave, cada palavra fica parada pelo menos 1 s depois de assentar quando a fala deixa.

## 0.10.1 (2026-11-12)

- **Link do UltraVoice.** Quando o dono ainda não tem a voz do UltraVoice, o Editor Chefe manda o link do produto (https://ultracerebro.com.br/ultravoice/) e diz que o Magnus dele conduz a instalação; enquanto isso, a ElevenLabs funciona. Vale na mensagem do script, no guia do estilo 10 e no catálogo.

## 0.10.0 (teste, 2026-11-12)

- **Reel sem gravação (estilo 10) com a voz do UltraVoice.** O Motion narrado agora aceita a voz do UltraVoice, o nosso caminho de voz sem custo: a voz que o dono aprovou no app VoiceStudio, gerada no computador dele, sem o texto sair de lá. Com o perfil da voz no `marca.json` (`voz.ultravoice_perfil`), ela é a padrão; sem ele, a voz sai da ElevenLabs, como antes; sem nenhuma das duas, o Editor Chefe pede uma. Se o perfil está lá e o app está fechado, ele para e pede para abrir, sem trocar sozinho para a ElevenLabs paga (com o sim do dono, `--elevenlabs` gera por ela).
- **O tempo de cada palavra, também no UltraVoice.** O UltraVoice não diz quando cada palavra é falada. O Editor Chefe transcreve a voz gerada com a mesma transcrição que legenda os vídeos gravados e alinha com o texto aprovado, palavra por palavra; palavra ouvida diferente fica com o tempo do lugar e aparece numa lista para ouvir na prévia. O `words.json` sai no mesmo formato da ElevenLabs, e o resto do estilo não muda. Se a transcrição reconhece menos de 70% do texto, ele para e pede para gerar de novo.
- **O mesmo dicionário de pronúncia nos dois caminhos.** Antes de gerar, o texto passa pelo dicionário do UltraVoice (`scripts/pronuncia.txt`): "OAB" vira "Óabê" e "A.I." vira "Ei Ai". A voz fala a troca; a legenda continua com a palavra do roteiro.
- **A conferência de dado pessoal continua valendo** nos dois caminhos: CPF, CNPJ, telefone, e-mail ou nome de pessoa no roteiro param a geração até o dono tirar ou confirmar.
- **Ainda não testado com a voz de verdade:** os testes usam uma cópia falsa do app e da transcrição. A geração com o VoiceStudio real, num Mac com chip Apple, e o resultado ouvido ficam para a conferência antes de publicar.

## Versões anteriores

- **0.9.3** (2026-11-08): título no ritmo da fala, marca-texto na palavra forte e estilo 8 com a fala inteira nos cartões, sem legenda.
- **0.9.2** (2026-11-06): rosto no terço de cima, tela dividida 40/60 e capa do perfil com o ângulo bonito.
- **0.9.1** (2026-10-30): banco central de peças ligado, lido pelo commit fixo e conferido pelo SHA-256.
- **0.9.0** (2026-10-29): estilos Destaques tipográficos e Papelaria, peças em duas famílias, 24 logos de aplicativo e banco de peças que se alimenta sozinho.
- **0.8.2** (2026-10-27): o vídeo termina sem quadro vazio e o áudio não trava com a máquina carregada.
- **0.8.1** (2026-10-24): nenhum quadro sem vídeo nas emendas.
- **0.8.0** (2026-10-24): corte fino com a melhor tomada, efeitos sonoros CC0, aviso de dado pessoal na tela e mesmo estilo do último vídeo.
- **0.7.0** (2026-10-22): capa do perfil com gancho para a grade do Instagram.
- **0.6.1** (2026-10-19): aproximação no rosto nas frases de ênfase e visuais de cor fortes.
- **0.6.0** (2026-10-19): enquadramento que segue o rosto, limpeza de ruído, visuais de cor e conferência automática.
- **0.5.2** (2026-10-16): sem regras de proibição de voz, música ou imagem.
- **0.5.1** (2026-10-16): preparar com autoteste, roteiro como referência e README em 6 passos.
- **0.5.0** (2026-10-16): catálogo único dos estilos e das capas e confirmação do pedido preenchido.
- **0.4.0** (2026-10-15): estilo 10, Motion narrado.
- **0.3.2** (2026-10-12): caminho da pasta de dados no Windows.
- **0.3.1** (2026-10-12): legenda opaca no Painel escuro.
- **0.3.0** (2026-10-12): estilos de tela dividida e roteiro com trecho e tipo de vídeo.
- **0.2.1** (2026-10-12): capa sem cópia repetida quando o primeiro trecho é curto.
- **0.2.0** (2026-10-11): gancho de capa (Faixa, Manchete, Editorial) e o estilo Caixinha de pergunta.
- **0.1.0** (2026-10-10).
