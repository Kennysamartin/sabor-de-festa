# Sabor de Festa — site de bolos gelados

Site da Sabor de Festa, marca de bolos gelados (bolo molhadinho embrulhado no papel alumínio, com clima de festa de infância). O cliente monta o pedido num carrinho e finaliza pelo WhatsApp com a mensagem pronta.

O briefing completo está em `prompt-sabor-de-festa.md`. Leia esse arquivo quando precisar de detalhes de layout, cardápio, carrinho ou animações.

## Continuidade entre sessões (IMPORTANTE)

O progresso do projeto fica no arquivo PROGRESSO.md, importado logo abaixo. Ele é a memória do projeto entre janelas (depois de `/clear`, de fechar o VS Code etc.).

@PROGRESSO.md

### Ao começar uma sessão nova
1. Leia o PROGRESSO.md acima antes de qualquer outra coisa.
2. Se ele ainda estiver com os campos "(preencher)", analise o projeto (arquivos, `package.json`, `git log`) e preencha com o estado real.
3. Na primeira resposta, diga em até 3 linhas: onde paramos, qual é o próximo passo e se existe alguma pendência. Depois pergunte se deve seguir por ali.

### Durante e ao final do trabalho
- Atualize o PROGRESSO.md sempre que concluir uma tarefa, tomar uma decisão importante ou encontrar um bug. Não espere o fim da sessão.
- Quando o usuário disser "salve o progresso", "vou dar clear" ou rodar `/salvar`, atualize o PROGRESSO.md na hora e confirme.
- Mantenha o PROGRESSO.md curto (menos de 80 linhas). Ele é carregado em toda sessão. No Histórico, deixe só as 5 sessões mais recentes e resuma as antigas numa linha em "Feito".
- Escreva o que é útil para retomar o trabalho: arquivos mexidos, o que funciona, o que falta. Não escreva um diário do que foi conversado.
- Ao concluir algo que funciona, sugira um commit no git com uma mensagem clara (não faça commit sem o usuário concordar).

## Stack
- Vite + HTML, CSS e JavaScript puro (sem React ou outro framework pesado).
- Animações: Motion (pacote `motion`, gratuito). GSAP e Lenis são opcionais.
- Publicação futura: GitHub Pages ou Vercel.

## Comandos
- `npm install`: instala as dependências
- `npm run dev`: servidor local para testar
- `npm run build`: gera a versão final em `dist/`

## Estrutura esperada
- `index.html`: página única com as seções (topo, cardápio, como funciona, sobre, rodapé)
- `src/data/produtos.js`: lista de produtos (nome, descrição, peso, preço, sabores, categoria, etiquetas)
- `src/config.js`: número do WhatsApp e outras configurações da loja
- `src/` (demais arquivos): JS e CSS (carrinho, animações, estilos)
- `public/img/`: fotos dos produtos e do banner

## Regras do projeto
- Responda e escreva textos do site em português do Brasil.
- Cores: use só a paleta tirada da logo, em variáveis CSS (`--cor-primaria`, `--cor-secundaria`, `--cor-destaque`, `--cor-fundo`, `--cor-texto`). Nunca coloque cor solta no código.
- Mobile first: teste em 375px de largura e no computador.
- Animações respeitam `prefers-reduced-motion`.
- Referências de design (Pedaço do Céu para o topo, Drilicious para o cardápio): copie só a estrutura e o estilo, nunca textos, fotos ou logos delas.
- Produtos e preços são editados só em `src/data/produtos.js`. O número do WhatsApp só em `src/config.js`.
- Antes de instalar uma biblioteca nova, diga qual é e por quê.
- Mensagem do WhatsApp: montar com `https://wa.me/NUMERO?text=` + `encodeURIComponent`, listando cada produto com quantidade e preço, o total e os dados do cliente.
