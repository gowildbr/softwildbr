// Rolê Aleatório • somar o tempo no lugar e os deslocamentos de ida e volta.
// Tempos fictícios em minutos, sem consulta a serviços de mapas.
const passeios = [
  { nome: 'Praça', visita: 30, trecho: 10 },
  { nome: 'Mirante', visita: 45, trecho: 20 },
  { nome: 'Cachoeira', visita: 75, trecho: 35 }
]

export default function filtrar(minutos) {
  const opcoes = passeios.flatMap(({ nome, visita, trecho }) => {
    const total = visita + 2 * trecho
    return total <= Number(minutos) ? [nome + ' (' + total + ' min)'] : []
  })
  return opcoes.join(' · ') || 'Nenhum passeio cabe nesse intervalo.'
}
