# Ze Moba

[![Sola e Vesk se enfrentam acima de Aster Reach](./starglade.jpg)](https://ze-moba.vercel.app)

**Ze Moba** é um MOBA 3D que roda direto no navegador, todo em português. Escolha um entre **200 Pilotos** e lute em três arenas. Avance pelas três rotas, derrube os pilares e destrua o núcleo inimigo. Cada partida **5 contra 5** roda no seu próprio aparelho, com quatro bots no seu time e cinco bots adversários. Não precisa de servidor de partidas nem de conta.

🎮 **Jogar agora:** https://ze-moba.vercel.app

O Ze Moba é uma versão traduzida para o português do [Starglade Astra](https://github.com/kevintngo/starglade-astra), de **kevintngo**.

## Como começar

Abra **Jogar** para ver os 200 Pilotos. Cada posição tem 40 especialistas. Busque por nome ou visual, filtre por posição ou vire a página com as setas. Em telas de toque, você também pode deslizar sobre os retratos. Selecione uma habilidade para ver a animação e ler como ela funciona.

Alterne entre **Aster Reach**, **Hotel Palma** e **Jackpot City** no topo da tela de Pilotos. A arena muda o cenário e o visual de cada Piloto, mantendo as mesmas rotas, regras e atributos. Escolha uma posição e a dificuldade dos bots, depois toque em **Iniciar partida**. O jogo funciona no computador e no celular, em pé ou deitado, em navegadores com **WebGL 2**.

Você também pode mudar o cenário em **Pausar → Trocar Piloto**. Ver outro cenário não mexe na partida pausada. A escolha vale quando você começa uma nova partida.

## Controles

### Computador (mouse e teclado)

| Tecla / botão | Ação |
| --- | --- |
| Botão direito | Mover ou atacar |
| Botão esquerdo | Inspecionar um alvo |
| A e depois clique | Mover atacando |
| S | Parar |
| Q · W · E · R | Segure para mirar, solte para lançar |
| Ctrl + habilidade | Aprender ou melhorar a habilidade |
| D · F | Salto de fase ou Impulso |
| B | Voltar à base |
| P | Abrir a loja (na base ou enquanto espera renascer) |
| G | Colocar farol de visão |
| Y | Travar ou destravar a câmera |
| Espaço | Centralizar no seu Piloto |
| Rodinha do mouse | Zoom |
| Setas | Mover a câmera |
| Tab | Segure para ver as estatísticas / placar |
| M · Esc | Silenciar ou pausar |

Resumo: clique com o botão direito no chão para mover ou num oponente para atacar. Segure Q, W, E ou R e solte para lançar; clique com o botão direito para cancelar. Você também melhora habilidades pelo botão de "mais".

### Celular e tablet (toque)

| Ação | Como fazer |
| --- | --- |
| Mover e atacar | Arraste o analógico esquerdo para mover. Segure o botão grande de ataque à direita. Os dois botões pequenos ao lado miram em minions ou construções. |
| Mirar uma habilidade | Toque para lançar num alvo próximo. Arraste para mirar e solte. Deslize até o X vermelho para cancelar. Toque num mais dourado para melhorar uma habilidade. |
| Focar um rival | Toque no retrato de um rival para continuar mirando nele. Toque de novo para soltar. Toque no chão ou no mapa para se deslocar. |
| Olhar ao redor | Arraste o mapa para explorar. Solte para voltar. Pince o campo de batalha para dar zoom. Você pode girar o celular quando quiser. |
| Comprar na base | Toque em Voltar e fique parado. Toque no seu ouro na base ou enquanto espera renascer para comprar equipamentos. |

O jogo toca música e falas depois que você interage com ele. Para jogar offline, use **Salvar** nas configurações do jogo.

## Tecnologias

- **Three.js r187** com **WebGL 2** para os gráficos 3D
- JavaScript (ES modules) rodando só no navegador, sem backend
- Bots locais: toda a partida é simulada no seu aparelho
- Service Worker (`sw.js`) e Web App Manifest para instalar como app e jogar offline
- Site estático: pode ser hospedado em qualquer servidor de arquivos

> Este repositório contém a versão publicada para navegador (arquivos já compilados e otimizados), igual à do projeto original.

## Rodar localmente

Você precisa do [Node.js](https://nodejs.org/) 18 ou mais novo (só para subir um servidor local de arquivos).

```bash
git clone https://github.com/belchiorjuniorr2/ze-moba.git
cd ze-moba
npm start
```

Depois abra o endereço que aparecer no terminal (normalmente http://localhost:3000). O comando `npm run dev` faz a mesma coisa. Não há etapa de build: os arquivos já estão prontos para o navegador.

Sem Node, dá para usar o Python:

```bash
python3 -m http.server 8000
```

e abrir http://localhost:8000.

> Abra o jogo por um servidor local (http://...), não clicando direto no `index.html`, porque o navegador bloqueia módulos JavaScript abertos como arquivo.

## Publicar na Vercel

1. Importe este repositório na [Vercel](https://vercel.com/new).
2. Em **Framework Preset**, escolha **Other**.
3. Deixe **Build Command** vazio e use a raiz do repositório como **Output Directory**.
4. Clique em **Deploy**.

Pela linha de comando:

```bash
npm i -g vercel
vercel --prod
```

## Estrutura

```
index.html          Página inicial
assets/             Código do jogo (Three.js e lógica), estilos e mapas
art/                Modelos, texturas, sons, músicas e fontes
sw.js               Service Worker (cache e modo offline)
play.webmanifest    Manifesto do app
third-party.txt     Licenças das bibliotecas usadas
```

## Créditos

- Jogo original: [Starglade Astra](https://github.com/kevintngo/starglade-astra), por **Kevin Ngo (kevintngo)**. Todo o design, a arte, o som e a programação do jogo são dele.
- Tradução para português e nome "Ze Moba": José Belchior Pereira Junior (Zé).
- Bibliotecas: [Three.js](https://threejs.org/) (MIT), fflate (MIT) e o decodificador Meshoptimizer (MIT). Veja os [avisos de terceiros](./third-party.txt).
- Fontes: [Source Sans 3](./art/deck/fonts/source-sans-3-OFL.txt) e [Spectral](./art/deck/fonts/spectral-OFL.txt), ambas sob a SIL Open Font License.

## Licença

O projeto original Starglade Astra **não traz um arquivo de licença**, então todos os direitos sobre o jogo e seus recursos continuam com o autor original, kevintngo. Este repositório é uma tradução feita para uso pessoal e demonstração, com crédito ao autor. As bibliotecas e fontes incluídas seguem suas próprias licenças (MIT e OFL), listadas acima.
