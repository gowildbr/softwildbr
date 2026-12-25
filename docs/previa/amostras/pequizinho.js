// Rota do Pequizinho • associar cenas a pontos de uma trilha por horário.
// Segundos desde o início da viagem e distância acumulada em km.
const trilha = [[0, 0], [600, 4], [1200, 7], [1800, 9]]

export default function localizar(segundos) {
  const tempo = Number(segundos)
  const ponto = trilha.reduce((melhor, atual) =>
    Math.abs(atual[0] - tempo) < Math.abs(melhor[0] - tempo) ? atual : melhor
  )
  return 'Ponto mais próximo no tempo · km ' + ponto[1] +
    ' · diferença de ' + Math.abs(ponto[0] - tempo) + ' s.'
}
