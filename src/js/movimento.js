// Wrapper do Motion que respeita prefers-reduced-motion:
// com a preferência ativa, as animações terminam na hora (sem movimento).
import { animate as animar, inView, stagger } from 'motion'

const consulta = window.matchMedia('(prefers-reduced-motion: reduce)')
export const semMovimento = () => consulta.matches

export function animate(alvo, quadros, opcoes = {}) {
  if (semMovimento()) {
    const finais = Object.fromEntries(
      Object.entries(quadros).map(([k, v]) => [k, Array.isArray(v) ? v[v.length - 1] : v]),
    )
    return animar(alvo, finais, { duration: 0 })
  }
  return animar(alvo, quadros, opcoes)
}

export { inView, stagger }
