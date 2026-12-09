---
name: identidade-visual
description: Identidade visual da Sabor de Festa (bolos gelados). Use SEMPRE antes de criar ou alterar qualquer tela, seção, componente, banner, cor, fonte ou texto de marketing do site, para manter as cores e o estilo da logo.
---

# Identidade visual — Sabor de Festa

Site em Vite + HTML/CSS/JS puro. Logo: `public/logo.png` (selo circular, fundo transparente). Nunca distorça, recorte ou recolora a logo.

## Paleta (variáveis em `src/styles/base.css`)

| Variável | Hex | Uso |
|---|---|---|
| `--cor-primaria` | `#c94456` | Botões, preços, aba ativa. Rosa da logo escurecido para passar no WCAG AA com texto branco (4,7:1) |
| `--cor-secundaria` | `#a2d3d7` | Azul "gelado" |
| `--cor-destaque` | `#d7ad6d` | Dourado: bordas pontilhadas, anel do selo, ícones do rodapé |
| `--cor-fundo` | `#fdfbf2` | Creme |
| `--cor-texto` | `#71442e` | Marrom: texto, rodapé |
| `--cor-rosa-logo` | `#e96877` | Rosa original: só decoração/títulos grandes (com branco dá 3,1:1, reprova AA) |
| `--cor-azul-claro`, `--cor-rosa-claro`, `--cor-dourado-claro` | | Fundos de seção e de card |

Regras: use sempre as variáveis, nunca hex soltos. Ao criar combinação nova de texto/fundo, confira contraste ≥ 4,5:1.

## Tipografia
- **EB Garamond** 500/600 (`--fonte-titulo`): títulos e nomes de produto (a mesma fonte da Drilicious).
- **Montserrat** variável (`--fonte-texto`): texto, botões, preços.
- **Pacifico** (`--fonte-marca`): só a frase de marca do hero. Nada mais.
- Evite: rótulos em CAIXA ALTA, destacar uma única palavra do título com outra cor.

## O elemento marcante
A borda em ondinhas da logo. Aparece em:
- foto do hero recortada no selo (`clip-path: url(#selo-recorte)`, gerado em `src/js/selo.js`), com anel dourado e pontilhado;
- divisória entre seções: classe `.ondas` (azul) ou `.ondas ondas--rosa`.
Não espalhe o motivo em outros lugares: o resto do site fica discreto.

## Componentes
- Botões em pílula: `.btn .btn--primario`, `.btn--contorno`, `.btn--grande`.
- Card de produto (estrutura da Drilicious): horizontal, foto à esquerda 112px/176px, raio 16px, borda 1px, sombra leve que cresce no hover.
- Ícones: `lucide`, via `<span data-icone="Nome">` no HTML ou `icone('Nome')` no JS (`src/js/icones.js`; importe o ícone novo lá).

## Movimento
Motion (`src/js/movimento.js`): sempre use o `animate` dali, que respeita `prefers-reduced-motion`. Movimento só para a entrada do hero, os cards e respostas a ações (adicionar, abrir carrinho).

## Tom de voz
Português do Brasil, afetivo e direto ("molhadinho", "gostinho de festa"). Frases curtas. Botões dizem o que fazem ("Adicionar", "Finalizar pedido").
