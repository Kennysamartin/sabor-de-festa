# Progresso do projeto

> Arquivo mantido pelo Claude. Atualizado a cada tarefa concluída e antes de cada /clear.

## Status atual
Site completo e testado, agora com as fotos reais dos 12 produtos (bolos gelados e pudins) e a foto de destaque no "Sobre nós". Falta conteúdo real: preços dos produtos novos, número do WhatsApp, Instagram e texto do "Sobre nós".

## Próximo passo
Revisar preços de encomendas e bebidas.

## Feito
- Briefing do site criado em prompt-sabor-de-festa.md
- Logo sem fundo em `public/logo.png` (script `scripts/remover_fundo.py`)
- Site em Vite + JS puro: header fixo com hambúrguer, hero com foto no selo em ondinhas, cardápio em abas com cards estilo Drilicious, carrinho em gaveta com localStorage e envio pelo WhatsApp, como funciona, sobre nós, rodapé com alérgenos
- Animações com Motion + Lenis; tudo desliga com prefers-reduced-motion
- Skills do projeto (`identidade-visual`, `cardapio`, `remover-fundo`), plugin frontend-design, CLAUDE.md, PROGRESSO.md e `/salvar`
- Fotos dos produtos: `.webp` em `public/img/produtos/` (13), originais JPG em `assets-originais/fotos/` (no .gitignore, junto com o zip)
- Cardápio: 10 bolos + nova aba Pudins (2), cada um com `imagem` e `alt`; moldura fixa 4:5 com cover centralizado, shimmer enquanto carrega, fade ao carregar, zoom 1.05 no hover; 2 primeiras fotos eager, resto lazy
- Testado no dev em 375px e 1440px: 12 fotos carregam, nenhum 404, nenhum erro no console, cards com foto todos da mesma altura (238px celular / 299px desktop)
- Peso de bolos e pudins: "Aprox. 130g" (combos: "3 × aprox. 130g" etc.; mini bolos de festa e bebidas mantidos)
- "Brigadeiro" renomeado para "Chocomousse" (id `brigadeiro` e foto `bolo-brigadeiro.webp` mantidos; descrição ainda fala de brigadeiro)
- Preços dos 10 bolos definidos pelo usuário (Coco 14; Coco c/ doce de leite 15; Prestígio, Chocomousse, Ninho c/ Nutella, Doce de leite c/ ameixa, Camafeu 16; Maracujá 15; Ninho c/ frutas vermelhas 18; Floresta negra 21)
- Fundo do banner: foto da confeitaria `public/img/hero-fundo.webp` (original `assets-originais/fotos/hero-fundo.jpeg`) com véu creme em gradiente (forte no texto, leve no selo; vertical no celular). Ondinhas do fim do banner invertidas (creme recortando a foto). Frase de marca do hero passou para `--cor-primaria-escura`. Contraste medido sobre a foto: tudo ≥ 5,4
- Animação do "Ver cardápio" (`src/js/ir-cardapio.js`, botões com `data-ir-cardapio`): onda no clique, rolagem macia (Lenis 1.2s), título sobe + linha em ondinhas dourada se desenha (`.titulo-onda`), abas e cards em cascata com mola; com movimento reduzido só fade. Também no botão do carrinho vazio (fecha a gaveta antes)
- Corrigido: links do menu paravam 96px antes da seção (o Lenis já desconta o `scroll-padding-top`; tirado o offset manual)
- Selo do banner: ilustração do papel alumínio trocada por foto do bolo de chocolate (versão Gemini 864×1152 no lugar da `images.jpg` de 399×501); alt e width/height atualizados no index.html
- Horário de funcionamento: "Todos os dias, das 11:00 às 00:00" (`HORARIO` em `src/config.js`, aparece no rodapé)
- Logo do topo aumentada de 52 para 66px; barra do topo de 68 para 80px (`--altura-topo` em base.css; offset do Lenis em main.js -96)
- Combo 3 sabores e Combo família: foto `combos.webp` (imagem Gemini com 15 bolos/pudins; original `assets-originais/fotos/combos.jpeg`). As plaquinhas da imagem usam nomes antigos (Brigadeiro, Ninho com Chocolate, Pudim de Paçoca...)
- Corrigido: no celular a etiqueta (Mais vendido/Novo) cortava o nome do produto; abaixo de 640px ela fica no canto da foto
- Água mineral: foto `agua-mineral.webp` (garrafa Crystal 500 ml enviada pelo usuário, centralizada em tela 4:5 transparente; original em `assets-originais/fotos/agua-mineral.png`)
- Corrigido: shimmer de carregamento não aparecia em cards de tom azul/dourado (especificidade CSS em `cardapio.css`)
- Refrigerante lata: foto `refrigerantes.webp` (Coca-Cola + Guaraná, enviada pelo usuário; original .avif em `assets-originais/fotos/`); sabor Fanta Laranja removido
- "Doce de leite com ameixa" renomeado para "Olho de sogra" (id e foto mantidos)
- "Floresta negra" renomeado para "Fatia perfeita Floresta Negra" (id e foto mantidos)
- "Nozes com doce de leite" renomeado para "Camafeu de nozes" (id e foto mantidos)
- Preços dos pudins: Pudim de leite 12; Pudim com farofa crocante (paçoca) 14
- Preços dos combos: Combo 3 sabores 42; Combo família 81; Dupla + refrigerante 33
- "Sobre nós" com o texto real do usuário; a frase "Confeitaria artesanal com frescor e sofisticação" virou destaque (`.sobre__destaque`, itálico rosa escuro)
- Corrigido: no celular (<640px) nome e descrição dos cards cortavam em 2 linhas com "…"; agora aparecem inteiros, a foto estica junto com o texto (mín. 170px) e o nome tem line-height 1.25 (`cardapio.css`). No computador nada mudou
- Dupla + refrigerante: foto `combo-dupla.webp` (duas fatias de chocolate em pratos, recortada em 4:5 de 704×1521; original `assets-originais/fotos/combo-dupla.jpeg`). A foto não mostra refrigerante
- "Sem estoque": campo `semEstoque: true` em `produtos.js` (selo na foto, foto apagada, botão desativado, item sai do carrinho salvo). Sem estoque desde 09/12: os 2 pudins e as 2 encomendas para festa
- Rodapé: CNPJ (`CNPJ` em `src/config.js`, linha do ©) e coluna "Compra segura" (HTTPS conferido no site no ar, sem cartão/senha no site, dados só no aparelho); no carrinho, aviso "Você confere tudo no WhatsApp antes de pagar". Ícones novos Lock e ShieldCheck
- Primeiro item do cardápio renomeado: "Bolo gelado tradicional" → "Bolo gelado de coco" → "Coco" (id `tradicional` e foto `bolo-gelado-tradicional.webp` mantidos)

## Em andamento / pendências
- `src/data/produtos.js`: encomendas e bebidas com preços de exemplo
- `src/config.js`: dados reais (WhatsApp (11) 93618-8214 → `5511936188214`; Instagram `sabordefestaa__`)
- `public/img/hero.webp` (selo do banner): foto Gemini do bolo de chocolate com colherada, 864×1152 (original `assets-originais/fotos/hero-selo-gemini.jpeg`). Resolvido o problema de resolução e origem da `images.jpg`
- Encomendas para festa sem foto (mostram a logo apagada); cards com seletor de sabor são mais altos que os outros da mesma aba
- CNPJ 68.885.297/0001-00 informado pelo usuário tem dígitos verificadores inválidos (o certo para essa base seria -52): publicado assim mesmo a pedido do usuário (09/12); confirmar no cartão CNPJ
- `index.html`: logo tem erro "Sabor de **de** Festa"
- Duplicados para apagar: `.claude/skills/remover-fundo/{CLAUDE.md,PROGRESSO.md,salvar.md}` e `.claude/skills/prompt-sabor-de-festa.md`
- Git: repositório público https://github.com/Kennysamartin/sabor-de-festa (branch main). Publicação: `.github/workflows/deploy.yml` (GitHub Pages, a cada push na main) → no ar em https://kennysamartin.github.io/sabor-de-festa/ (testado 09/12: sem 404 nem erros)

## Bugs conhecidos
- Nenhum no site. No PC do usuário o Windows está com "reduzir animações" ligado: ele não vê as animações (comportamento correto). Atenção: o servidor de dev do Vite às vezes não percebe uma edição (aconteceu em `cardapio.css`); se algo parecer antigo, salve o arquivo de novo ou reinicie o `npm run dev`
- Ao editar arquivos pelo PowerShell 5.1, use `-Encoding utf8` na leitura também (sem isso ele lê UTF-8 como ANSI e estraga os acentos)

## Decisões tomadas
- Stack: Vite + HTML/CSS/JS puro, animações com Motion. GSAP 3.15.1 instalado a pedido do usuário (09/12), ainda sem uso no código
- Pedido finalizado pelo WhatsApp com mensagem pronta
- Topo inspirado na Pedaço do Céu; cardápio, fontes e cards inspirados na Drilicious
- Paleta tirada da logo; primária `#c94456` (rosa escurecido, AA com branco); `#e96877` só decorativo
- Fontes: EB Garamond + Montserrat; Pacifico só na frase de marca do hero
- Elemento marcante: borda em ondinhas da logo (selo do hero e divisórias `.ondas`)
- `base: './'` no Vite; `imagem` aceita `/img/...` e o `cardapio.js` tira a barra e prefixa a base (funciona no GitHub Pages)
- Produtos renomeados para casar com as fotos: Coco → Coco com doce de leite; Ninho com Morango → Ninho com frutas vermelhas; Ninho com Nutella → Ninho com chocolate (depois voltou a ser "Ninho com Nutella" a pedido do usuário)
- Altura igual dos cards só no computador (a moldura 4:5 define a altura; nome e descrição cortados em 2 linhas). No celular é uma coluna só, então o texto aparece inteiro
- Foto "duo" (vertical) no "Sobre nós", no lugar da logo

## Histórico (últimas 5 sessões)
- 2026-12-08: logo sem fundo, site refeito de React para JS puro seguindo o briefing, memória do projeto criada
- 2026-12-08: fotos reais no cardápio (12 produtos + aba Pudins + destaque no Sobre nós), testes em 375px/1440px; primeiro item renomeado para "Bolo gelado de coco"
