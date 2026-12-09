// Animação do botão "Ver cardápio": onda no clique, rolagem macia e chegada encenada
// (título sobe, linha em ondinhas se desenha, abas e cards entram em cascata).
// Com prefers-reduced-motion: sem movimento, só um fade nos cards.
import { animate as animarLivre, stagger } from 'motion'
import { suspenderEntradaDosCards } from './cardapio.js'
import { semMovimento } from './movimento.js'

const ALTURA_TOPO = 96 // barra do topo (80px) + folga
const suave = [0.22, 1, 0.36, 1]

// ---------- onda (ripple) a partir do ponto do clique ----------
function ondaNoBotao(botao, evento) {
  const caixa = botao.getBoundingClientRect()
  const tamanho = Math.max(caixa.width, caixa.height) * 2.2
  // clique pelo teclado (Enter) não tem coordenada: a onda sai do centro
  const x = evento.clientX ? evento.clientX - caixa.left : caixa.width / 2
  const y = evento.clientY ? evento.clientY - caixa.top : caixa.height / 2
  const onda = document.createElement('span')
  onda.className = 'onda-clique'
  Object.assign(onda.style, {
    width: `${tamanho}px`,
    height: `${tamanho}px`,
    left: `${x - tamanho / 2}px`,
    top: `${y - tamanho / 2}px`,
  })
  botao.append(onda)
  animarLivre(onda, { scale: [0, 1], opacity: [0.45, 0] }, { duration: 0.6, ease: 'easeOut' }).then(() =>
    onda.remove(),
  )
  animarLivre(botao, { scale: [1, 0.94, 1] }, { duration: 0.3, ease: suave })
}

// ---------- chegada no cardápio ----------
function prepararChegada() {
  // esconde antes de rolar, para a cascata acontecer quando a seção estiver na tela
  document.querySelectorAll('#cardapio-titulo, .titulo-onda, .abas .aba, [data-grade] .card').forEach((el) => {
    el.style.opacity = '0'
  })
}

function animarChegada() {
  const titulo = document.getElementById('cardapio-titulo')
  const onda = document.querySelector('.titulo-onda')
  const traco = onda?.querySelector('path')
  const abas = document.querySelectorAll('.abas .aba')
  const cards = document.querySelectorAll('[data-grade] .card')

  if (semMovimento()) {
    // só opacidade, sem deslocamento
    ;[titulo, onda, ...abas].forEach((el) => el && (el.style.opacity = '1'))
    animarLivre(cards, { opacity: [0, 1] }, { duration: 0.35 })
    return
  }

  animarLivre(titulo, { opacity: [0, 1], y: [24, 0] }, { duration: 0.6, ease: suave })

  if (onda && traco) {
    const comprimento = traco.getTotalLength()
    traco.style.strokeDasharray = comprimento
    onda.style.opacity = '1'
    animarLivre(traco, { strokeDashoffset: [comprimento, 0] }, { duration: 0.9, delay: 0.2, ease: 'easeInOut' })
  }

  animarLivre(abas, { opacity: [0, 1], x: [-18, 0] }, { duration: 0.45, delay: stagger(0.06, { startDelay: 0.25 }), ease: suave })

  animarLivre(
    cards,
    { opacity: [0, 1], y: [36, 0], scale: [0.96, 1] },
    { type: 'spring', stiffness: 260, damping: 20, delay: stagger(0.07, { startDelay: 0.35 }) },
  )
}

// ---------- rolagem ----------
function irAoCardapio() {
  const alvo = document.getElementById('cardapio')
  const titulo = document.getElementById('cardapio-titulo')
  suspenderEntradaDosCards()

  const chegou = () => {
    animarChegada()
    titulo.focus({ preventScroll: true }) // leitor de tela e teclado continuam do cardápio
  }

  if (semMovimento()) {
    window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - ALTURA_TOPO, behavior: 'instant' })
    prepararChegada()
    requestAnimationFrame(chegou)
    return
  }

  prepararChegada()
  if (window.lenis) {
    window.lenis.scrollTo(alvo, {
      // sem offset: o Lenis já desconta o scroll-padding-top do html (= altura do topo)
      duration: 1.2,
      easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), // easeInOutCubic
      onComplete: chegou,
    })
  } else {
    window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - ALTURA_TOPO, behavior: 'smooth' })
    setTimeout(chegou, 700)
  }
}

export function iniciarIrCardapio() {
  document.querySelectorAll('[data-ir-cardapio]').forEach((botao) => {
    botao.addEventListener('click', (e) => {
      e.preventDefault()
      e.stopPropagation() // o Lenis também rolaria sozinho com o link #cardapio
      if (!semMovimento()) ondaNoBotao(botao, e)

      // o "Ver cardápio" do carrinho vazio: fecha a gaveta primeiro
      const gaveta = botao.closest('[data-carrinho]')
      if (gaveta) {
        gaveta.querySelector('.carrinho__fechar').click()
        setTimeout(irAoCardapio, semMovimento() ? 0 : 320)
      } else {
        irAoCardapio()
      }
    })
  })
}
