import '@fontsource/eb-garamond/500.css'
import '@fontsource/eb-garamond/600.css'
import '@fontsource-variable/montserrat'
import '@fontsource/pacifico'
import 'lenis/dist/lenis.css'

import '../styles/base.css'
import '../styles/topo.css'
import '../styles/hero.css'
import '../styles/cardapio.css'
import '../styles/carrinho.css'
import '../styles/secoes.css'

import Lenis from 'lenis'
import { CIDADE, CNPJ, HORARIO, INSTAGRAM } from '../config.js'
import { iniciarCardapio } from './cardapio.js'
import { iniciarCarrinho, linkWhatsApp } from './carrinho.js'
import { iniciarIrCardapio } from './ir-cardapio.js'
import { preencherIcones } from './icones.js'
import { animate, semMovimento, stagger } from './movimento.js'
import { criarSelo } from './selo.js'
import { iniciarTopo } from './topo.js'

// ---------- Conteúdo vindo de config.js ----------
const saudacao = 'Olá, Sabor de Festa! Gostaria de fazer um pedido.'
document.querySelectorAll('[data-whatsapp]').forEach((a) => (a.href = linkWhatsApp(saudacao)))
document.querySelectorAll('[data-instagram]').forEach((a) => (a.href = `https://instagram.com/${INSTAGRAM}`))
document.querySelectorAll('[data-instagram-nome]').forEach((s) => (s.textContent = `@${INSTAGRAM}`))
document.querySelectorAll('[data-horario]').forEach((s) => (s.textContent = HORARIO))
document.querySelectorAll('[data-cidade]').forEach((s) => (s.textContent = CIDADE))
document.querySelectorAll('[data-cnpj]').forEach((s) => (s.textContent = CNPJ))
document.querySelectorAll('[data-ano]').forEach((s) => (s.textContent = new Date().getFullYear()))

criarSelo()
preencherIcones()
iniciarTopo()
iniciarCarrinho()
iniciarCardapio()
iniciarIrCardapio()

// ---------- Rolagem suave (Lenis), desligada com movimento reduzido ----------
if (!semMovimento()) {
  // anchors: true sem offset, porque o Lenis já desconta o scroll-padding-top do html (altura do topo)
  const lenis = new Lenis({ autoRaf: true, anchors: true })
  // a gaveta do carrinho rola sozinha, sem o Lenis
  document.querySelector('[data-carrinho]').setAttribute('data-lenis-prevent', '')
  window.lenis = lenis
}

// ---------- Hero: entrada em sequência + foto flutuando ----------
animate(
  '.hero [data-seq]',
  { opacity: [0, 1], y: [18, 0] },
  { duration: 0.6, delay: stagger(0.1, { startDelay: 0.1 }), ease: [0.22, 1, 0.36, 1] },
)
animate('.hero__foto', { opacity: [0, 1], scale: [0.94, 1] }, { duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] })
if (!semMovimento()) {
  animate('.hero__foto .selo', { y: [0, -12, 0], rotate: [0, 1.5, 0] }, { duration: 6, repeat: Infinity, ease: 'easeInOut' })
}
