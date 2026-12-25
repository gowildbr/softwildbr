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
let current = 0
function showPhoto(step) {
  current = (current + step + slides.length) % slides.length
  const [file, caption, description] = slides[current]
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
