// Gera o contorno em ondinhas da logo como <clipPath> SVG.
// O CSS usa `clip-path: url(#selo-recorte)` para recortar a foto do hero.

export function criarSelo({ ondas = 26, profundidade = 0.035 } = {}) {
  const passos = 720
  const pontos = []
  for (let i = 0; i <= passos; i++) {
    const t = (i / passos) * Math.PI * 2
    // |sen| dá ondas arredondadas por fora e "bicos" para dentro, como a borda da logo
    const r = 0.5 - profundidade + profundidade * Math.abs(Math.sin((t * ondas) / 2))
    pontos.push(`${(0.5 + r * Math.cos(t)).toFixed(4)},${(0.5 + r * Math.sin(t)).toFixed(4)}`)
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', '0')
  svg.setAttribute('height', '0')
  svg.setAttribute('aria-hidden', 'true')
  svg.style.position = 'absolute'
  svg.innerHTML = `<defs><clipPath id="selo-recorte" clipPathUnits="objectBoundingBox"><polygon points="${pontos.join(' ')}"/></clipPath></defs>`
  document.body.prepend(svg)
}
