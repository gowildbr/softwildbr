const menu = document.querySelector('.menu')
const nav = document.querySelector('#menu')
menu.hidden = false
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false')
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'))
})
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) closeMenu()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu()
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) closeMenu()
})

const gallery = document.querySelector('.gallery')
const picture = document.querySelector('.hero picture')
const photo = picture.querySelector('img')
const slides = [
  ['gruta', 'Na gruta', photo.alt],
  ['bancada', 'Na bancada', 'Müller trabalha no computador ao lado de uma janela na oficina.'],
  ['estrada', 'Na estrada', 'Gerly ao volante, com uma estrada de terra ao fundo.']
]
photo.addEventListener('load', () => picture.classList.remove('trocando'))
let current = 0
function showPhoto(step) {
  current = (current + step + slides.length) % slides.length
  const [file, caption, description] = slides[current]
  picture.classList.add('trocando')
  picture.parentElement.dataset.photo = file
  picture.querySelector('source').srcset = './media/' + file + '-v.webp'
  photo.src = './media/' + file + '-h.webp'
  photo.alt = description
  const label = gallery.querySelector('.label')
  label.querySelector('span').textContent = '0' + (current + 1) + ' / 03'
  label.lastChild.textContent = ' ' + caption
}
gallery.querySelectorAll('button').forEach((button, index) => {
  button.addEventListener('click', () => showPhoto(index ? 1 : -1))
})
gallery.hidden = false

// A ficha que sai continua visível até o fim do recolhimento.
// Sem JavaScript, o próprio <details name="fichas"> cuida da exclusividade.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const projects = document.querySelector('.list')
const cards = [...projects.querySelectorAll('details')]
let transition

function finishTransition() {
  if (!transition) return
  cancelAnimationFrame(transition.frame)
  for (const { card, panel, expand } of transition.items) {
    card.open = expand
    card.setAttribute('name', 'fichas')
    card.removeAttribute('data-closing')
    panel.inert = false
    panel.removeAttribute('style')
  }
  projects.classList.remove('moving')
  transition = null
}

function toggleCard(selected) {
  const opening = !selected.open || selected.hasAttribute('data-closing')
  if (transition) cancelAnimationFrame(transition.frame)

  // Numa inversão, partimos da posição visível, sem saltar até o fim.
  const items = cards.filter(card => card.open || card === selected).map(card => {
    const panel = card.querySelector('.fold')
    const from = card.open ? panel.getBoundingClientRect().height : 0
    return { card, panel, from, expand: card === selected && opening }
  })
  const top = selected.getBoundingClientRect().top
  const above = items.slice(0, items.findIndex(item => item.card === selected))
    .reduce((total, item) => total + item.from, 0)

  projects.classList.add('moving')
  for (const {card, panel, expand} of items) {
    if (!expand) card.removeAttribute('name')
    card.toggleAttribute('data-closing', !expand)
    panel.inert = !expand
  }
  selected.open = true
  for (const item of items) {
    item.height = item.panel.firstElementChild.getBoundingClientRect().height
    item.to = item.expand ? item.height : 0
  }

  const distance = Math.max(...items.map(i => Math.abs(i.to - i.from) / (i.height || 1)))
  const duration = (opening ? 470 : 350) * Math.sqrt(Math.min(1, distance))
  const started = performance.now()
  const startY = scrollY
  // Manter o título à vista quando a ficha anterior fecha acima dele.
  const shift = opening ? top - above - Math.max(16, Math.min(top - above, innerHeight * .55)) : 0
  transition = { items, follow: !!shift }

  function draw(now) {
    const t = duration ? Math.max(0, Math.min(1, (now - started) / duration)) : 1
    const eased = 1 - (1 - t) ** 3 * (1 + 2.5 * t)
    for (const { panel, from, to, height } of items) {
      const size = from + (to - from) * eased
      const reveal = Math.min(1, size / Math.min(360, height || 1))
      panel.style.height = size + 'px'
      panel.style.opacity = reveal
      panel.style.setProperty('--rise', (1 - reveal) * -10 + 'px')
    }
    if (transition.follow) window.scrollTo({ top: startY + shift * eased, behavior: 'instant' })
    if (t === 1) finishTransition()
    else transition.frame = requestAnimationFrame(draw)
  }
  draw(started)
}

for (const card of cards) {
  const heading = card.querySelector('summary')
  const copy = card.querySelector('.copy')
  const panel = document.createElement('div')
  panel.className = 'fold'
  copy.before(panel)
  panel.append(copy)
  heading.addEventListener('click', event => {
    if (reducedMotion.matches) return
    event.preventDefault()
    toggleCard(card)
  })
}

// O gesto do visitante sempre tem prioridade sobre a correção de rolagem.
for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
  window.addEventListener(event, () => {
    if (transition) transition.follow = false
  }, {passive: true})
}
window.addEventListener('hashchange', finishTransition)
reducedMotion.addEventListener('change', finishTransition)
