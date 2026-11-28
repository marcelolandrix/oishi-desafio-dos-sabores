# OiSH! — Desafio dos Sabores

Quiz infantil gratuito da Turma do Oishi-kun. O jogo é estático, sem cadastro, publicidade, telemetria ou dependências carregadas pela internet. O recorde, as medalhas e a preferência de som ficam no navegador.

## Jogar localmente

Na raiz do projeto, execute `python3 -m http.server 8000` e abra [localhost:8000](http://localhost:8000/). O servidor local permite testar módulos JavaScript e o service worker. Em produção, o GitHub Pages fornece HTTPS.

A Aventura sorteia duas perguntas de cada categoria no nível escolhido. O modo de personagem tem cinco perguntas e libera a medalha a partir de quatro acertos. O Desafio do Gibi tem dez perguntas próprias e usa a mesma seleção para todas as faixas, em ordem sorteada.

## Adicionar as artes oficiais

1. Copie a logomarca oficial para `assets/logo/oishi-logo.png`.
2. Copie as ilustrações para `assets/characters/` com os nomes `oishi-kun.png`, `ebi-chan.png`, `mido-kun.png`, `gyo-kun.png`, `manga-chan.png` e `turma-completa.png`.
3. Em `assets/artwork.json`, liste somente os arquivos adicionados. Use caminhos relativos a `assets/`, por exemplo `["logo/oishi-logo.png", "characters/turma-completa.png"]`.
4. Aumente a versão do cache em `sw.js` e teste os novos arquivos online e offline.

Os cinco retratos fornecidos estão incluídos em WebP. Eles compõem a galeria na abertura e no resultado enquanto a ilustração coletiva não for adicionada. A arte individual aceita WebP ou PNG, com preferência pelo PNG quando ambos constam no catálogo. O jogo apresenta espaços reservados para artes ausentes. Os WebP das pastas de fundos são padrões decorativos locais. Os ícones da PWA são símbolos provisórios e podem ser trocados por ícones oficiais nos mesmos tamanhos.

## Editar as perguntas

`js/questions.js` contém 75 perguntas temáticas e 10 do gibi. Os grupos temáticos seguem a ordem dos cinco personagens e dos três níveis mostrados no arquivo. Cada linha tem enunciado, resposta correta, duas alternativas e explicação, separados por `|`. Use três alternativas distintas. Os IDs derivam do grupo e da posição. Acrescente novas linhas ao final do grupo para preservar IDs existentes. O jogo embaralha as alternativas sem alterar o banco.

Valide o banco, os sorteios, a pontuação e as conquistas com Node.js 22.7 ou mais recente.

```sh
node --test tests/game.test.mjs
```

O teste de navegador em `tests/browser.cjs` usa Playwright, instalado à parte para desenvolvimento. Sirva a **pasta pai** com `python3 -m http.server 8000` para simular a publicação em subpasta e rode, de dentro do projeto:

```sh
npm install --prefix /tmp/oishi-test playwright
/tmp/oishi-test/node_modules/.bin/playwright install chromium
NODE_PATH=/tmp/oishi-test/node_modules node tests/browser.cjs
```

## Publicar e atualizar com GitHub Pages

1. Envie o conteúdo para a raiz da branch `main` de um repositório público no GitHub. O slug sugerido é `oishi-desafio-dos-sabores`, pois o GitHub restringe a pontuação de nomes de repositório.
2. No GitHub, vá a **Settings → Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, selecione **main** e **/(root)** e salve.
3. Em **Settings → Pages**, aguarde a conclusão do deploy e copie o endereço mostrado em **Visit site**. O formato comum é `https://SEU-USUARIO.github.io/oishi-desafio-dos-sabores/`.
4. Em cada atualização de código, conteúdo ou imagens, aumente a versão em `sw.js`. Publique a mudança junto dos demais arquivos. O navegador ativa o novo cache e remove os caches antigos do jogo. Recarregue a página após a atualização do service worker.
5. Para instalar, use o menu de instalação do Chrome ou **Compartilhar → Adicionar à Tela de Início** no Safari do iPhone ou iPad. O jogo fica disponível offline após o primeiro carregamento completo.

## Criar o QR Code

Abra o endereço público definitivo no Chrome e use **Compartilhar → Criar código QR** para baixar a imagem. Antes de imprimir, escaneie o QR com um celular e confirme que ele abre a página inicial do jogo pelo HTTPS.
