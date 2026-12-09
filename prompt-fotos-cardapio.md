# Implementar as fotos dos bolos no cardápio

Coloque as fotos reais dos produtos no cardápio do site, no lugar dos placeholders. Leia o `CLAUDE.md` e o `PROGRESSO.md` antes de começar.

## 1. Organizar os arquivos
1. A pasta `fotos-bolos-renomeadas` (ou o arquivo `fotos-bolos-renomeadas.zip`, que deve ser extraído primeiro) está na raiz do projeto ou em `%USERPROFILE%\Downloads`. Se não achar, me pergunte onde está.
2. Copie os arquivos `.webp` da subpasta `web/` para `public/img/produtos/`. Eles já estão otimizados para o site (no máximo 1200px).
3. A subpasta `originais/` tem as mesmas fotos em JPG, com qualidade cheia. Guarde em `assets-originais/fotos/` (fora do `public`) e adicione essa pasta ao `.gitignore`, para não pesar o repositório.

## 2. Ligar cada foto ao produto
No `src/data/produtos.js`, adicione o campo `imagem` (caminho `/img/produtos/NOME.webp`) e o campo `alt` (descrição curta da foto, para acessibilidade) em cada produto. Use esta tabela. Se algum produto ainda não existir, crie com os campos padrão (nome, descrição, peso, preço, categoria, etiquetas) e deixe o preço como `0` com um comentário `// TODO: preço`.

| Arquivo | Produto | Categoria |
|---|---|---|
| bolo-gelado-tradicional.webp | Bolo gelado tradicional (massa branca molhadinha) | Bolos gelados |
| bolo-coco-com-doce-de-leite.webp | Coco com doce de leite | Bolos gelados |
| bolo-prestigio.webp | Prestígio | Bolos gelados |
| bolo-brigadeiro.webp | Brigadeiro | Bolos gelados |
| bolo-ninho-com-chocolate.webp | Ninho com chocolate | Bolos gelados |
| bolo-ninho-com-frutas-vermelhas.webp | Ninho com frutas vermelhas | Bolos gelados |
| bolo-maracuja.webp | Maracujá | Bolos gelados |
| bolo-doce-de-leite-com-ameixa.webp | Doce de leite com ameixa | Bolos gelados |
| bolo-nozes-com-doce-de-leite.webp | Nozes com doce de leite | Bolos gelados |
| bolo-floresta-negra.webp | Floresta negra | Bolos gelados |
| pudim-de-leite.webp | Pudim de leite | Pudins |
| pudim-com-farofa.webp | Pudim com farofa crocante | Pudins |
| bolo-chocolate-com-ninho-duo.webp | Foto de destaque (não é produto) | — |

- Se a categoria "Pudins" não existir, crie como uma aba nova do cardápio.
- Se já houver produtos com nomes parecidos (ex.: "Ninho com Morango"), associe à foto mais próxima e me avise da troca, em vez de duplicar.
- A foto `bolo-chocolate-com-ninho-duo.webp` é vertical e mostra duas fatias. Use como imagem de destaque, no hero ou na seção "Sobre nós". Não use num card.

## 3. Enquadramento nos cards
As fotos têm proporções diferentes: a maioria é vertical (3:4), e a floresta negra é horizontal (4:3). Mesmo assim, todos os cards precisam ficar iguais:
- Moldura com proporção fixa (`aspect-ratio`), no mesmo padrão de enquadramento já usado nos cards (o estilo inspirado na Drilicious). Se ainda não houver padrão, use `4 / 5`.
- `object-fit: cover` com `object-position: center`. Em todas as fotos o prato está no centro, então o corte não perde o bolo. Confira a floresta negra em especial.
- Fundo da moldura numa cor clara da paleta (as fotos têm fundo creme), para não aparecer faixa branca enquanto a imagem carrega.
- `loading="lazy"` e `decoding="async"` em todas as fotos, menos as primeiras visíveis na tela. Coloque `width` e `height` no `<img>` para a página não pular quando a foto carrega.

## 4. Animação
- Quando a foto terminar de carregar, ela aparece com um fade suave (e a moldura mostra um shimmer leve enquanto espera).
- No hover do card, a foto dá um zoom leve (escala 1.05) dentro da moldura, sem vazar.
- Respeite `prefers-reduced-motion`.

## 5. Conferir e registrar
1. Rode `npm run dev` e confira o cardápio em 375px e no computador: todas as fotos aparecem, nenhuma foto distorcida, nenhum card com altura diferente.
2. Confira se nenhum caminho de imagem dá erro 404 no console.
3. Me mostre a lista final: produto → foto.
4. Atualize o `PROGRESSO.md` e sugira um commit.
