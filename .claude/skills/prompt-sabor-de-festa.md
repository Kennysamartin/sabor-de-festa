# Projeto: site da Sabor de Festa (bolos gelados)

Crie o site da Sabor de Festa, uma marca de bolos gelados (aquele bolo molhadinho embrulhado no papel alumínio, com cara de festa de infância). Use duas referências, cada uma para uma parte do site. Pegue só a estrutura e o estilo: não copie textos, imagens, logos nem marcas delas.

## Antes de começar
1. **Paleta:** procure a logo da Sabor de Festa neste projeto (arquivos como `logo.*`, em qualquer pasta). Abra a imagem, extraia as cores principais e monte uma paleta em variáveis CSS (`--cor-primaria`, `--cor-secundaria`, `--cor-destaque`, `--cor-fundo`, `--cor-texto`). Todo o site usa só essa paleta. Confira se o contraste entre texto e fundo é legível (WCAG AA).
2. **Referências:** abra as duas URLs abaixo e inspecione o HTML/CSS (fontes, tamanhos, bordas, sombras, espaçamentos):
   - Topo/banner: https://xn--confeitariapedaodoceu-g4b.com.br/
   - Cardápio, fontes e enquadramento dos produtos: https://drilicious.com.br
3. **Ferramentas:** você pode instalar bibliotecas com npm e usar skills e plugins que ajudem neste estilo de site. Use o plugin **frontend-design** (se não estiver instalado, rode `/plugins` e instale a partir do marketplace oficial da Anthropic). Antes de instalar qualquer coisa, me diga o que vai instalar e por quê.

## Stack
- Vite + HTML, CSS e JavaScript puro (sem framework pesado). Deve ser fácil de publicar depois no GitHub Pages ou na Vercel.
- Animações gratuitas: **Motion** (motion.dev, pacote `motion`, licença MIT). Se algum efeito ficar melhor com **GSAP** (gratuito, incluindo os plugins), pode usar. Para rolagem suave, **Lenis** é opcional.
- Mobile first e totalmente responsivo.

## 1. Topo e banner (baseado na Pedaço do Céu)
Reproduza só a estrutura do topo deles:
- **Header:** logo compacta à esquerda. Links "Cardápio", "Como funciona" e "Sobre nós" (âncoras). Botão de destaque "Pedir no WhatsApp". No celular, menu hambúrguer. Header fixo, que ganha fundo e sombra ao rolar a página.
- **Hero:** logo completa com uma frase curta de marca; título grande (ex.: "Bolos gelados que têm gosto de festa"); um parágrafo dizendo que o cliente monta o pedido online e envia pelo WhatsApp; dois botões, "Ver cardápio" (rola até o cardápio) e "Pedir no WhatsApp"; três selos curtos (ex.: "Pedidos online", "Encomendas para festas", "Feito na hora"); uma imagem grande do produto ao lado (no celular, embaixo).
- Textos e imagem são nossos. Use uma imagem placeholder em `/public/img/hero.webp` que eu troco depois.

## 2. Cardápio (baseado na Drilicious)
Siga a organização, as fontes e o enquadramento dos produtos deles:
- **Categorias em abas horizontais** com rolagem lateral no celular, cada uma com a contagem de itens. Ex.: "Bolos gelados (6)", "Combos (3)", "Encomenda para festas (2)", "Bebidas (2)".
- **Card de produto:** foto no mesmo formato e com o mesmo arredondamento, sombra e borda que a Drilicious usa (confira no CSS deles), nome, descrição curta, peso ou tamanho, preço, seletor "Selecione um sabor" quando houver variação e botão "Adicionar".
- **Etiquetas pequenas** no card: "Encomenda", "Mais vendido", "Novo".
- **Fontes:** descubra quais fontes a Drilicious usa (pelo CSS ou pelo link do Google Fonts). Use as mesmas se forem gratuitas; se não, a alternativa gratuita mais parecida do Google Fonts.
- Os produtos ficam num arquivo `src/data/produtos.js`, fácil de editar. Inclua itens de exemplo: Coco, Ninho com Morango, Prestígio, Brigadeiro, Ninho com Nutella, Maracujá, um combo de 3 sabores e o "Cento de bolos gelados para festa".

## 3. Carrinho e finalização pelo WhatsApp
- Carrinho em gaveta lateral (drawer), com contador de itens no header e um botão flutuante no celular.
- O cliente pode mudar a quantidade (+/−), remover itens e ver o subtotal de cada item e o total.
- Campos opcionais antes de finalizar: nome, entrega ou retirada, endereço e observações.
- O carrinho fica salvo no `localStorage`.
- **Finalizar pedido** abre o WhatsApp com a mensagem pronta, montada com `https://wa.me/NUMERO?text=` e o texto passado por `encodeURIComponent`. Deixe `NUMERO` numa constante em `src/config.js` (formato `5511999999999`). Modelo da mensagem:

```
Olá, Sabor de Festa! Quero fazer um pedido:

• 2x Bolo gelado de Coco - R$ 36,00
• 1x Ninho com Morango - R$ 18,00

Total: R$ 54,00
Nome: ...
Entrega/Retirada: ...
Endereço: ...
Observações: ...
```

## 4. Animações (estilo motion)
- Hero: título, texto e botões entram em sequência (fade + leve subida); a imagem tem uma flutuação suave em loop.
- Cards do cardápio aparecem com stagger ao entrar na tela; ao passar o mouse, sobem levemente e a sombra cresce.
- Troca de aba do cardápio com transição suave.
- Ao clicar em "Adicionar", o contador do carrinho dá um "pulo" e aparece um toast de confirmação.
- Gaveta do carrinho com animação de mola (spring).
- Respeite `prefers-reduced-motion`: com essa preferência ativa, desligue as animações.

## 5. Outras seções (simples)
- **Como funciona:** 3 passos (escolha, monte o carrinho, envie pelo WhatsApp).
- **Sobre nós:** espaço para a história da marca.
- **Rodapé:** contato, Instagram, horário e aviso de alérgenos (contém glúten e leite).

## Entrega
1. Mostre o plano e a paleta que extraiu da logo antes de escrever o código.
2. Rode `npm run dev` e confira no celular (largura de 375px) e no computador.
3. Ao terminar, me diga como trocar os produtos, as fotos e o número do WhatsApp.
