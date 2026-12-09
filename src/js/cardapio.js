// Cardápio: abas de categoria (com contagem) e cards de produto.
import { brl, categorias, produtos } from '../data/produtos.js'
import { adicionar } from './carrinho.js'
import { icone } from './icones.js'
import { animate, inView, semMovimento, stagger } from './movimento.js'

const base = import.meta.env.BASE_URL
const abasEl = document.querySelector('[data-abas]')
const grade = document.querySelector('[data-grade]')
let atual = categorias[0].id
let trocando = false

function preco(v) {
  const [reais, centavos] = brl(v).replace(/^R\$\s?/, '').split(',')
  return `<p class="preco" aria-label="${brl(v)}">
    <span class="preco__rs" aria-hidden="true">R$</span>
    <span class="preco__reais" aria-hidden="true">${reais}</span>
    <span class="preco__centavos" aria-hidden="true">,${centavos}</span>
  </p>`
}

// '/img/x.webp' ou 'img/x.webp' → caminho relativo à base do site (funciona no GitHub Pages em subpasta)
const caminho = (arquivo) => `${base}${arquivo.replace(/^\//, '')}`

// Só as duas primeiras fotos da primeira aba carregam já; o resto é lazy.
const QTD_PRIORITARIAS = 2

function card(p, i, prioritaria) {
  const carregamento = prioritaria && i < QTD_PRIORITARIAS ? 'eager' : 'lazy'
  // width/height na proporção da moldura (4:5): reserva o espaço e evita a página pular
  const foto = p.imagem
    ? `<img class="card__img" src="${caminho(p.imagem)}" alt="${p.alt ?? p.nome}"
         width="400" height="500" loading="${carregamento}" decoding="async" />`
    : `<img class="card__marca" src="${caminho('logo.png')}" alt="" width="400" height="400" loading="lazy" decoding="async" />`

  const sabores = p.sabores
    ? `<fieldset class="sabores">
        <legend class="sr-only">Escolha um sabor para ${p.nome}</legend>
        ${p.sabores
          .map(
            (s, i) => `<label class="sabor">
              <input type="radio" name="sabor-${p.id}" value="${s}" ${i === 0 ? 'checked' : ''} />
              <span>${s}</span>
            </label>`,
          )
          .join('')}
      </fieldset>`
    : ''

  return `
  <article class="card${p.semEstoque ? ' card--sem-estoque' : ''}" data-id="${p.id}">
    <div class="card__principal">
      <div class="card__foto card__foto--${p.tom ?? 'rosa'}${p.imagem ? ' card__foto--com-imagem' : ''}">${foto}${
        p.semEstoque ? '<span class="selo-estoque">Sem estoque</span>' : ''
      }</div>
      <div class="card__info">
        <div class="card__cabeca">
          <h3 class="card__nome">${p.nome}</h3>
          ${p.etiqueta ? `<span class="etiqueta etiqueta--${p.etiqueta.split(' ')[0]}">${p.etiqueta}</span>` : ''}
        </div>
        <p class="card__desc">${p.descricao}</p>
        ${p.tamanho ? `<p class="card__tamanho">${p.tamanho}</p>` : ''}
        ${preco(p.preco)}
      </div>
    </div>
    <div class="card__rodape">
      <div class="card__acao">
        ${p.sabores && !p.semEstoque ? `<span class="card__rotulo">Selecione um sabor</span>` : ''}
        ${
          p.semEstoque
            ? `<button type="button" class="btn-add" disabled>Sem estoque</button>`
            : `<button type="button" class="btn-add" data-adicionar="${p.id}">
          ${icone('Plus', 18)}<span>Adicionar</span>
        </button>`
        }
      </div>
      ${p.semEstoque ? '' : sabores}
    </div>
  </article>`
}

function renderAbas() {
  abasEl.innerHTML = categorias
    .map((c) => {
      const qtd = produtos.filter((p) => p.categoria === c.id).length
      const ativa = c.id === atual
      return `<button type="button" class="aba" role="tab" id="aba-${c.id}"
        aria-selected="${ativa}" tabindex="${ativa ? 0 : -1}" data-categoria="${c.id}">
        ${c.nome} <span class="aba__qtd">(${qtd})</span>
      </button>`
    })
    .join('')
}

let primeiraRenderizacao = true

function renderGrade() {
  grade.setAttribute('aria-labelledby', `aba-${atual}`)
  grade.innerHTML = produtos
    .filter((p) => p.categoria === atual)
    .map((p, i) => card(p, i, primeiraRenderizacao))
    .join('')
  primeiraRenderizacao = false
  observarFotos()
}

// Fade da foto: a moldura mostra o shimmer até a imagem terminar de carregar.
function observarFotos() {
  grade.querySelectorAll('.card__img').forEach((img) => {
    const pronta = () => img.closest('.card__foto').classList.add('carregada')
    if (img.complete && img.naturalWidth) pronta()
    else {
      img.addEventListener('load', pronta, { once: true })
      // se a foto falhar, tira o shimmer e volta ao fundo liso (sem ícone de imagem quebrada)
      img.addEventListener('error', () => img.closest('.card__foto').classList.add('erro'), { once: true })
    }
  })
}

const cards = () => grade.querySelectorAll('.card')

async function trocarAba(id) {
  if (id === atual || trocando) return
  trocando = true
  atual = id
  renderAbas()
  document.getElementById(`aba-${id}`).scrollIntoView({ block: 'nearest', inline: 'nearest' })
  await animate(grade, { opacity: 0, y: 8 }, { duration: 0.15 })
  renderGrade()
  animate(grade, { opacity: [0, 1], y: [8, 0] }, { duration: 0.25 })
  animate(cards(), { opacity: [0, 1], y: [14, 0] }, { duration: 0.35, delay: stagger(0.05) })
  trocando = false
}

export function iniciarCardapio() {
  renderAbas()
  renderGrade()

  abasEl.addEventListener('click', (e) => {
    const aba = e.target.closest('[data-categoria]')
    if (aba) trocarAba(aba.dataset.categoria)
  })

  // setas do teclado navegam entre as abas
  abasEl.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return
    const i = categorias.findIndex((c) => c.id === atual)
    const prox = categorias[(i + (e.key === 'ArrowRight' ? 1 : -1) + categorias.length) % categorias.length]
    trocarAba(prox.id).then(() => document.getElementById(`aba-${prox.id}`).focus())
  })

  grade.addEventListener('click', (e) => {
    const botao = e.target.closest('[data-adicionar]')
    if (!botao) return
    const id = botao.dataset.adicionar
    const escolhido = grade.querySelector(`input[name="sabor-${id}"]:checked`)
    adicionar(id, escolhido?.value ?? null)
    animate(botao, { scale: [1, 0.92, 1] }, { duration: 0.25 })
  })

  // cards entram em sequência quando o cardápio aparece na tela
  // (a não ser que o botão "Ver cardápio" já esteja cuidando da entrada)
  if (!semMovimento()) {
    cards().forEach((c) => (c.style.opacity = '0'))
    inView(
      grade,
      () => {
        if (entradaSuspensa) return
        animate(cards(), { opacity: [0, 1], y: [24, 0] }, { duration: 0.5, delay: stagger(0.07), ease: 'easeOut' })
      },
      { amount: 0.1 },
    )
  }
}

let entradaSuspensa = false
export function suspenderEntradaDosCards() {
  entradaSuspensa = true
}
