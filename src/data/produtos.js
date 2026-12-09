// Cardápio da Sabor de Festa.
//
// Cada produto:
//   id         identificador único (minúsculo, com hífens)
//   categoria  um dos ids de `categorias`
//   nome, descricao, tamanho (peso ou porção), preco (em reais)
//   imagem     opcional: foto em public/, ex. '/img/produtos/bolo-prestigio.webp'
//   alt        descrição curta da foto (acessibilidade); obrigatória quando há imagem
//   etiqueta   opcional: 'Mais vendido' | 'Novo' | 'Encomenda'
//   sabores    opcional: lista de sabores para o cliente escolher
//   tom        cor de fundo quando não há foto: 'rosa' | 'azul' | 'dourado'
//   semEstoque opcional: true mostra "Sem estoque" e bloqueia o botão Adicionar
//              (apague a linha quando o produto voltar)
//
// Dica: descrições com até ~90 caracteres cabem inteiras no card.

export const categorias = [
  { id: 'bolos', nome: 'Bolos gelados' },
  { id: 'pudins', nome: 'Pudins' },
  { id: 'combos', nome: 'Combos' },
  { id: 'festa', nome: 'Encomenda para festas' },
  { id: 'bebidas', nome: 'Bebidas' },
]

const SABORES = [
  'Coco',
  'Coco com doce de leite',
  'Prestígio',
  'Chocomousse',
  'Ninho com Nutella',
  'Ninho com frutas vermelhas',
  'Maracujá',
]

export const produtos = [
  // ---------- Bolos gelados ----------
  {
    id: 'tradicional',
    categoria: 'bolos',
    nome: 'Coco',
    descricao: 'Massa branca molhadinha na calda de leite, do jeito das festas de antigamente.',
    tamanho: 'Aprox. 130g',
    preco: 14,
    imagem: '/img/produtos/bolo-gelado-tradicional.webp',
    alt: 'Fatia quadrada de bolo gelado de massa branca num prato branco',
    tom: 'azul',
  },
  {
    // antes: "Bolo gelado de Coco"
    id: 'coco-doce-de-leite',
    categoria: 'bolos',
    nome: 'Coco com doce de leite',
    descricao: 'Massa branca na calda de leite de coco, recheio de doce de leite e coco ralado.',
    tamanho: 'Aprox. 130g',
    preco: 15,
    etiqueta: 'Mais vendido',
    imagem: '/img/produtos/bolo-coco-com-doce-de-leite.webp',
    alt: 'Fatia de bolo gelado coberta de coco ralado, com recheio de doce de leite',
    tom: 'azul',
  },
  {
    id: 'prestigio',
    categoria: 'bolos',
    nome: 'Prestígio',
    descricao: 'Massa de chocolate, recheio cremoso de coco e cobertura de chocolate.',
    tamanho: 'Aprox. 130g',
    preco: 16,
    imagem: '/img/produtos/bolo-prestigio.webp',
    alt: 'Fatia de bolo de chocolate com recheio branco de coco e coco ralado na lateral',
    tom: 'dourado',
  },
  {
    id: 'brigadeiro',
    categoria: 'bolos',
    nome: 'Chocomousse',
    descricao: 'Massa de chocolate encharcada e brigadeiro de colher com granulado.',
    tamanho: 'Aprox. 130g',
    preco: 16,
    imagem: '/img/produtos/bolo-brigadeiro.webp',
    alt: 'Fatia de bolo de chocolate com brigadeiro e granulado num prato branco',
    tom: 'dourado',
  },
  {
    id: 'ninho-chocolate',
    categoria: 'bolos',
    nome: 'Ninho com Nutella',
    descricao: 'Massa branca com Creme Ninho e uma camada de Nutella no meio.',
    tamanho: 'Aprox. 130g',
    preco: 16,
    etiqueta: 'Novo',
    imagem: '/img/produtos/bolo-ninho-com-chocolate.webp',
    alt: 'Fatia de bolo branco com uma faixa de recheio de chocolate no centro',
    tom: 'rosa',
  },
  {
    // antes: "Ninho com Morango"
    id: 'ninho-frutas-vermelhas',
    categoria: 'bolos',
    nome: 'Ninho com frutas vermelhas',
    descricao: 'Massa branca, creme de leite Ninho e geleia de frutas vermelhas.',
    tamanho: 'Aprox. 130g',
    preco: 18,
    imagem: '/img/produtos/bolo-ninho-com-frutas-vermelhas.webp',
    alt: 'Fatia de bolo branco com recheio de creme e geleia vermelha num prato branco',
    tom: 'rosa',
  },
  {
    id: 'maracuja',
    categoria: 'bolos',
    nome: 'Maracujá',
    descricao: 'Massa branca com mousse de maracujá e calda azedinha da fruta.',
    tamanho: 'Aprox. 130g',
    preco: 15,
    imagem: '/img/produtos/bolo-maracuja.webp',
    alt: 'Fatia de bolo amarelo com recheio claro de mousse de maracujá',
    tom: 'azul',
  },
  {
    id: 'doce-de-leite-ameixa',
    categoria: 'bolos',
    nome: 'Olho de sogra',
    descricao: 'Massa branca molhadinha com doce de leite cremoso e pedaços de ameixa.',
    tamanho: 'Aprox. 130g',
    preco: 16,
    imagem: '/img/produtos/bolo-doce-de-leite-com-ameixa.webp',
    alt: 'Fatia de bolo amarelo com doce de leite e pedaços de ameixa escura',
    tom: 'dourado',
  },
  {
    id: 'nozes-doce-de-leite',
    categoria: 'bolos',
    nome: 'Camafeu de nozes',
    descricao: 'Massa com nozes picadas, recheio de doce de leite e farofa de nozes por cima.',
    tamanho: 'Aprox. 130g',
    preco: 16,
    imagem: '/img/produtos/bolo-nozes-com-doce-de-leite.webp',
    alt: 'Fatia de bolo de nozes com recheio de doce de leite e farelo de nozes no prato',
    tom: 'dourado',
  },
  {
    id: 'floresta-negra',
    categoria: 'bolos',
    nome: 'Fatia perfeita Floresta Negra',
    descricao: 'Massa de chocolate, recheio de cereja, chantilly de chocolate e raspas.',
    tamanho: 'Aprox. 130g',
    preco: 21,
    imagem: '/img/produtos/bolo-floresta-negra.webp',
    alt: 'Fatia de bolo floresta negra com cobertura de chocolate e uma cereja no topo',
    tom: 'rosa',
  },

  // ---------- Pudins ----------
  {
    id: 'pudim-de-leite',
    categoria: 'pudins',
    nome: 'Pudim de leite',
    descricao: 'Pudim de leite condensado lisinho, com bastante calda de caramelo.',
    tamanho: 'Aprox. 130g',
    preco: 12,
    imagem: '/img/produtos/pudim-de-leite.webp',
    alt: 'Pudim de leite com furo no meio e calda de caramelo num prato branco',
    semEstoque: true,
    tom: 'dourado',
  },
  {
    id: 'pudim-farofa',
    categoria: 'pudins',
    nome: 'Pudim com farofa crocante',
    descricao: 'Pudim de leite com calda de caramelo e farofa crocante por cima.',
    tamanho: 'Aprox. 130g',
    preco: 14,
    imagem: '/img/produtos/pudim-com-farofa.webp',
    alt: 'Pudim com farofa crocante por cima e calda de caramelo num prato branco',
    semEstoque: true,
    tom: 'dourado',
  },

  // ---------- Combos ----------
  {
    id: 'combo-3',
    categoria: 'combos',
    nome: 'Combo 3 sabores',
    descricao: 'Três bolos gelados. Diga os sabores de cada um nas observações do pedido.',
    tamanho: '3 × aprox. 130g',
    preco: 42,
    etiqueta: 'Mais vendido',
    imagem: '/img/produtos/combos.webp',
    alt: 'Vários bolos e pudins da Sabor de Festa arrumados sobre uma bancada de mármore',
    tom: 'rosa',
  },
  {
    id: 'combo-familia',
    categoria: 'combos',
    nome: 'Combo família',
    descricao: 'Seis bolos gelados sortidos, bom para dividir no fim de semana.',
    tamanho: '6 × aprox. 130g',
    preco: 81,
    imagem: '/img/produtos/combos.webp',
    alt: 'Vários bolos e pudins da Sabor de Festa arrumados sobre uma bancada de mármore',
    tom: 'azul',
  },
  {
    id: 'combo-dupla',
    categoria: 'combos',
    nome: 'Dupla + refrigerante',
    descricao: 'Dois bolos gelados do mesmo sabor e um refrigerante lata.',
    tamanho: '2 × aprox. 130g + 350 ml',
    preco: 33,
    sabores: SABORES,
    imagem: '/img/produtos/combo-dupla.webp',
    alt: 'Duas fatias de bolo gelado de chocolate com recheio cremoso, cada uma num prato com garfo',
    tom: 'dourado',
  },

  // ---------- Encomenda para festas (sem foto ainda) ----------
  {
    id: 'cento',
    categoria: 'festa',
    nome: 'Cento de bolos gelados para festa',
    descricao: 'Cem mini bolos gelados embrulhados um a um. Peça com 3 dias de antecedência.',
    tamanho: '100 un. de 60 g',
    preco: 320,
    etiqueta: 'Encomenda',
    sabores: SABORES,
    tom: 'rosa',
    semEstoque: true,
  },
  {
    id: 'meio-cento',
    categoria: 'festa',
    nome: 'Meio cento para festa',
    descricao: 'Cinquenta mini bolos gelados de um sabor, embrulhados um a um.',
    tamanho: '50 un. de 60 g',
    preco: 170,
    etiqueta: 'Encomenda',
    sabores: SABORES,
    tom: 'azul',
    semEstoque: true,
  },

  // ---------- Bebidas ----------
  {
    id: 'refrigerante',
    categoria: 'bebidas',
    nome: 'Refrigerante lata',
    descricao: 'Bem gelado.',
    tamanho: '350 ml',
    preco: 6,
    sabores: ['Coca-Cola', 'Guaraná'],
    imagem: '/img/produtos/refrigerantes.webp',
    alt: 'Uma lata de Coca-Cola e uma lata de Guaraná Antarctica lado a lado',
    tom: 'dourado',
  },
  {
    id: 'agua',
    categoria: 'bebidas',
    nome: 'Água mineral',
    descricao: 'Sem gás.',
    tamanho: '500 ml',
    preco: 4,
    imagem: '/img/produtos/agua-mineral.webp',
    alt: 'Garrafa de água mineral sem gás de 500 ml com rótulo azul',
    tom: 'azul',
  },
]

export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
