import bora from './amostras/bora.js'
import estrada from './amostras/estrada.js'
import pequizinho from './amostras/pequizinho.js'
import lembranca from './amostras/lembranca.js'
import farnel from './amostras/farnel.js'
import remetente from './amostras/remetente.js'
import role from './amostras/role.js'
import veredas from './amostras/veredas.js'
import deixa from './amostras/deixa.js'
import trilha from './amostras/trilha.js'
import cameras from './amostras/cameras.js'

const amostras = {
  'projeto-1': bora,
  'projeto-2': estrada,
  'projeto-3': pequizinho,
  'projeto-4': lembranca,
  'projeto-5': farnel,
  'projeto-6': remetente,
  'projeto-7': role,
  'projeto-8': veredas,
  'projeto-9': deixa,
  'projeto-10': trilha,
  'projeto-11': cameras
}

for (const [id, calcular] of Object.entries(amostras)) {
  const ficha = document.getElementById(id)
  const campo = ficha.querySelector('input, select')
  const saida = ficha.querySelector('output')
  function atualizar() {
    saida.value = calcular(campo.value)
  }
  campo.addEventListener('input', atualizar)
  atualizar()
  ficha.querySelector('.example').hidden = true
  ficha.querySelector('.trial').hidden = false
}

// As fichas também podem ser abertas pelos links do repositório.
function abrirFicha() {
  const id = location.hash.slice(1)
  if (!Object.hasOwn(amostras, id)) return
  const ficha = document.getElementById(id)
  ficha.open = true
  ficha.scrollIntoView({ behavior: 'instant' })
}
window.addEventListener('hashchange', abrirFicha)
abrirFicha()
