---
name: cardapio
description: Adicionar, editar, remover ou mudar preço de produtos (bolos gelados, combos, encomendas, bebidas) no cardápio da Sabor de Festa, criar categorias, incluir fotos de produtos ou do banner, ou trocar WhatsApp, Instagram e horário.
---

# Cardápio, fotos e contato

## Produtos — `src/data/produtos.js`
- `categorias`: as abas. A contagem "(6)" é calculada sozinha.
- `produtos`: um objeto por item:
```js
{
  id: 'doce-de-leite',            // único, minúsculo, com hífens
  categoria: 'bolos',             // id de uma categoria
  nome: 'Doce de Leite',
  descricao: 'Frase curta e apetitosa.',
  tamanho: '180 g',
  preco: 18,                      // número em reais
  imagem: '/img/produtos/doce-de-leite.webp', // opcional (a barra inicial é tratada em cardapio.js)
  alt: 'Fatia de bolo com doce de leite num prato branco', // obrigatório quando há imagem
  etiqueta: 'Novo',               // opcional: 'Mais vendido' | 'Novo' | 'Encomenda'
  sabores: ['Coco', 'Brigadeiro'],// opcional: mostra "Selecione um sabor"
  tom: 'dourado',                 // fundo sem foto: 'rosa' | 'azul' | 'dourado'
  semEstoque: true,               // opcional: selo "Sem estoque", foto apagada, botão bloqueado
}
```
Para o produto voltar ao estoque, apague a linha `semEstoque: true`.
Sem `imagem`, o card mostra a logo apagadinha sobre a cor do `tom`.

## Fotos
- Produtos: `public/img/produtos/`, `.webp`, até 1200px, prato no centro. A moldura do card é fixa em 4:5 (136×170 no celular, 176×220 a partir de 640px) com `object-fit: cover` centralizado, então fotos verticais ou horizontais ficam do mesmo tamanho.
- Originais em JPG ficam em `assets-originais/fotos/` (fora do git).
- Nome e descrição são cortados em 2 linhas para todos os cards terem a mesma altura: descrições de até ~90 caracteres cabem inteiras.
- Foto de destaque do "Sobre nós": `public/img/produtos/bolo-chocolate-com-ninho-duo.webp` (definida no `index.html`).
- Banner: substitua `public/img/hero.webp` por uma foto **quadrada** (~900×900); ela é recortada no selo em ondinhas.
- Converter/otimizar com Pillow: `python -c "from PIL import Image; im=Image.open('IN'); im.thumbnail((900,900)); im.save('OUT.webp', quality=82)"`.

## Contato — `src/config.js`
`NUMERO` (só dígitos: 55 + DDD + número), `INSTAGRAM` (sem @), `HORARIO`, `CIDADE`.

## Mensagem do WhatsApp
Montada em `montarMensagem()` em `src/js/carrinho.js`. O carrinho e os dados do cliente ficam no `localStorage` (`sabor-de-festa:carrinho` e `sabor-de-festa:dados`). Se mudar ids de produtos, itens antigos com id inexistente são descartados sozinhos.

Depois de mudar, rode `npm run build` para conferir.
