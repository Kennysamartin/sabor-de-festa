// Header: fundo e sombra ao rolar + menu hambúrguer no celular.

export function iniciarTopo() {
  const topo = document.querySelector('[data-topo], .topo')
  const botao = document.querySelector('[data-hamburguer]')
  const menu = document.getElementById('menu')

  const aoRolar = () => topo.classList.toggle('rolou', window.scrollY > 8)
  aoRolar()
  window.addEventListener('scroll', aoRolar, { passive: true })

  const definirMenu = (aberto) => {
    botao.setAttribute('aria-expanded', String(aberto))
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu')
    menu.classList.toggle('aberto', aberto)
    if (aberto) topo.classList.add('rolou')
    else aoRolar()
  }

  botao.addEventListener('click', () => definirMenu(botao.getAttribute('aria-expanded') !== 'true'))
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) definirMenu(false)
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) {
      definirMenu(false)
      botao.focus()
    }
  })
}
