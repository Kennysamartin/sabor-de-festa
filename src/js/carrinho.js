// Carrinho: estado salvo no localStorage, gaveta lateral e envio pelo WhatsApp.
import { NUMERO } from '../config.js'
import { brl, produtos } from '../data/produtos.js'
import { icone } from './icones.js'
import { animate, semMovimento } from './movimento.js'

const CHAVE_ITENS = 'sabor-de-festa:carrinho'
const CHAVE_DADOS = 'sabor-de-festa:dados'

const $ = (s) => document.querySelector(s)
const el = {
  gaveta: $('[data-carrinho]'),
  fundo: $('[data-fundo]'),
  itens: $('[data-itens]'),
  vazio: $('[data-vazio]'),
  total: $('[data-total]'),
  finalizar: $('[data-finalizar]'),
  form: $('[data-form]'),
  endereco: $('[data-campo-endereco]'),
  toast: $('[data-toast]'),
}
const contadores = document.querySelectorAll('[data-contador]')

// itens: [{ chave, id, sabor, qtd }] — a chave junta produto + sabor
// (produtos removidos ou sem estoque saem do carrinho salvo)
let itens = ler(CHAVE_ITENS, []).filter((i) => produtos.some((p) => p.id === i.id && !p.semEstoque))
let ultimoFoco = null

function ler(chave, padrao) {
  try {
    return JSON.parse(localStorage.getItem(chave)) ?? padrao
  } catch {
    return padrao
  }
}

function salvar() {
  try {
    localStorage.setItem(CHAVE_ITENS, JSON.stringify(itens))
  } catch {
    /* modo privado sem storage: segue só na memória */
  }
}

const produtoDe = (id) => produtos.find((p) => p.id === id)
const quantidadeTotal = () => itens.reduce((s, i) => s + i.qtd, 0)
const valorTotal = () => itens.reduce((s, i) => s + produtoDe(i.id).preco * i.qtd, 0)

// ---------- Ações ----------

export function adicionar(id, sabor = null) {
  if (produtoDe(id)?.semEstoque) return
  const chave = sabor ? `${id}::${sabor}` : id
  const item = itens.find((i) => i.chave === chave)
  if (item) item.qtd++
  else itens.push({ chave, id, sabor, qtd: 1 })
  salvar()
  render()
  pularContador()
  const p = produtoDe(id)
  mostrarToast(`Adicionado: ${p.nome}${sabor ? ` (${sabor})` : ''}`)
}

function alterar(chave, delta) {
  const item = itens.find((i) => i.chave === chave)
  if (!item) return
  item.qtd += delta
  if (item.qtd <= 0) itens = itens.filter((i) => i.chave !== chave)
  salvar()
  render()
}

function remover(chave) {
  itens = itens.filter((i) => i.chave !== chave)
  salvar()
  render()
  el.finalizar.focus()
}

// ---------- Interface ----------

function render() {
  const qtd = quantidadeTotal()
  contadores.forEach((c) => {
    c.textContent = qtd
    c.hidden = qtd === 0
  })

  el.vazio.hidden = itens.length > 0
  el.finalizar.disabled = itens.length === 0
  el.total.textContent = brl(valorTotal())

  el.itens.innerHTML = itens
    .map((i) => {
      const p = produtoDe(i.id)
      return `
      <li class="item">
        <div>
          <p class="item__nome">${p.nome}</p>
          ${i.sabor ? `<p class="item__sabor">Sabor: ${i.sabor}</p>` : ''}
          <p class="item__unit">${brl(p.preco)} cada</p>
        </div>
        <span class="item__subtotal">${brl(p.preco * i.qtd)}</span>
        <div class="item__controles">
          <div class="qtd">
            <button type="button" data-menos="${i.chave}" aria-label="Diminuir ${p.nome}">${icone('Minus', 18)}</button>
            <output aria-label="Quantidade">${i.qtd}</output>
            <button type="button" data-mais="${i.chave}" aria-label="Aumentar ${p.nome}">${icone('Plus', 18)}</button>
          </div>
          <button type="button" class="item__remover" data-remover="${i.chave}">${icone('Trash2', 16)} Remover</button>
        </div>
      </li>`
    })
    .join('')
}

function pularContador() {
  contadores.forEach((c) => animate(c, { scale: [1, 1.45, 1] }, { duration: 0.4, ease: 'easeOut' }))
}

let tempoToast
function mostrarToast(texto) {
  el.toast.innerHTML = `${icone('Check', 18)}<span>${texto}</span>`
  el.toast.hidden = false
  animate(el.toast, { opacity: [0, 1], y: [16, 0] }, { duration: 0.25 })
  clearTimeout(tempoToast)
  tempoToast = setTimeout(async () => {
    await animate(el.toast, { opacity: 0, y: 16 }, { duration: 0.2 })
    el.toast.hidden = true
  }, 2200)
}

// ---------- Gaveta ----------

export function abrir() {
  ultimoFoco = document.activeElement
  el.fundo.hidden = false
  el.gaveta.hidden = false
  document.body.style.overflow = 'hidden'
  animate(el.fundo, { opacity: [0, 1] }, { duration: 0.2 })
  animate(el.gaveta, { x: ['100%', '0%'] }, { type: 'spring', stiffness: 320, damping: 32 })
  el.gaveta.querySelector('[data-fechar-carrinho]').focus()
}

async function fechar() {
  if (el.gaveta.hidden) return
  document.body.style.overflow = ''
  animate(el.fundo, { opacity: 0 }, { duration: 0.2 })
  await animate(el.gaveta, { x: '100%' }, { duration: semMovimento() ? 0 : 0.25, ease: 'easeIn' })
  el.gaveta.hidden = true
  el.fundo.hidden = true
  ultimoFoco?.focus()
}

// mantém o Tab dentro da gaveta enquanto ela está aberta
function prenderFoco(e) {
  if (e.key !== 'Tab' || el.gaveta.hidden) return
  const focaveis = [...el.gaveta.querySelectorAll('button, a[href], input, textarea')].filter(
    (n) => !n.disabled && n.offsetParent !== null,
  )
  const [primeiro, ultimo] = [focaveis[0], focaveis[focaveis.length - 1]]
  if (e.shiftKey && document.activeElement === primeiro) {
    e.preventDefault()
    ultimo.focus()
  } else if (!e.shiftKey && document.activeElement === ultimo) {
    e.preventDefault()
    primeiro.focus()
  }
}

// ---------- Formulário e WhatsApp ----------

function dadosDoForm() {
  const f = new FormData(el.form)
  return {
    nome: (f.get('nome') || '').trim(),
    tipo: f.get('tipo') || '',
    endereco: (f.get('endereco') || '').trim(),
    obs: (f.get('obs') || '').trim(),
  }
}

function restaurarForm() {
  const d = ler(CHAVE_DADOS, {})
  el.form.nome.value = d.nome || ''
  el.form.endereco.value = d.endereco || ''
  el.form.obs.value = d.obs || ''
  if (d.tipo) el.form.querySelector(`input[name="tipo"][value="${d.tipo}"]`).checked = true
  el.endereco.hidden = d.tipo !== 'Entrega'
}

export function montarMensagem() {
  const d = dadosDoForm()
  const linhas = itens.map((i) => {
    const p = produtoDe(i.id)
    const nome = i.sabor ? `${p.nome} (${i.sabor})` : p.nome
    return `• ${i.qtd}x ${nome} - ${brl(p.preco * i.qtd)}`
  })
  const extras = [
    d.nome && `Nome: ${d.nome}`,
    d.tipo && `Entrega/Retirada: ${d.tipo}`,
    d.tipo === 'Entrega' && d.endereco && `Endereço: ${d.endereco}`,
    d.obs && `Observações: ${d.obs}`,
  ].filter(Boolean)

  return [
    'Olá, Sabor de Festa! Quero fazer um pedido:',
    '',
    ...linhas,
    '',
    `Total: ${brl(valorTotal())}`,
    ...extras,
  ]
    .join('\n')
    .replace(/ /g, ' ') // o toLocaleString usa espaço especial entre "R$" e o valor
}

export const linkWhatsApp = (texto) => `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`

// ---------- Início ----------

export function iniciarCarrinho() {
  restaurarForm()
  render()

  document.querySelectorAll('[data-abrir-carrinho]').forEach((b) => b.addEventListener('click', abrir))
  el.gaveta.addEventListener('click', (e) => {
    const alvo = e.target.closest('button, a')
    if (!alvo) return
    if (alvo.matches('[data-fechar-carrinho]')) fechar()
    else if (alvo.dataset.mais) alterar(alvo.dataset.mais, 1)
    else if (alvo.dataset.menos) alterar(alvo.dataset.menos, -1)
    else if (alvo.dataset.remover) remover(alvo.dataset.remover)
  })
  el.fundo.addEventListener('click', fechar)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fechar()
    prenderFoco(e)
  })

  el.form.addEventListener('input', () => {
    const d = dadosDoForm()
    el.endereco.hidden = d.tipo !== 'Entrega'
    try {
      localStorage.setItem(CHAVE_DADOS, JSON.stringify(d))
    } catch {
      /* ignora */
    }
  })
  el.form.addEventListener('submit', (e) => e.preventDefault())

  el.finalizar.addEventListener('click', () => {
    if (!itens.length) return
    window.open(linkWhatsApp(montarMensagem()), '_blank', 'noopener')
  })
}
