// Bora pra Goiás • busca por palavras em um catálogo fictício.
const lugares = [
  ['Trilha da Laje', 'trilha caminhada mirante'],
  ['Poço do Cipó', 'água cachoeira trilha'],
  ['Cozinha da Vila', 'comida doce café']
]

function normalizar(texto) {
  return texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
}

export default function buscar(consulta) {
  const termos = normalizar(consulta).split(/\s+/).filter(palavra => palavra.length > 1)
  if (!termos.length) return 'Digite pelo menos duas letras.'
  const resultados = lugares.filter(([nome, tags]) => {
    const indice = normalizar(nome + ' ' + tags)
    return termos.every(termo => indice.includes(termo))
  })
  return resultados.map(([nome]) => nome).join(' · ') || 'Nenhum resultado. Tente “café” ou “trilha”.'
}
