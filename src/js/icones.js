// Ícones do Lucide transformados em <svg> (sem framework).
import {
  AtSign,
  Check,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  Minus,
  PartyPopper,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Snowflake,
  Trash2,
  X,
} from 'lucide'

const icones = {
  AtSign,
  Check,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  Minus,
  PartyPopper,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Snowflake,
  Trash2,
  X,
}

export function icone(nome, tamanho = 20) {
  const no = icones[nome]
  if (!no) return ''
  const filhos = no
    .map(([tag, attrs]) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('')
  return `<svg class="icone" xmlns="http://www.w3.org/2000/svg" width="${tamanho}" height="${tamanho}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${filhos}</svg>`
}

// Troca cada <span data-icone="Nome"> do HTML pelo ícone.
export function preencherIcones(raiz = document) {
  raiz.querySelectorAll('[data-icone]').forEach((el) => {
    el.outerHTML = icone(el.dataset.icone, Number(el.dataset.tamanho) || 20)
  })
}
