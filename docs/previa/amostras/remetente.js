// Remetente • localizar uma fala pelo código do lote.
// Transcrições inventadas somente para a demonstração.
const trechos = new Map([
  ['DL-01', ['00:12', 'O ponto é quando a colher abre uma estrada no fundo do tacho.']],
  ['CE-02', ['01:05', 'Minha avó fazia essa borda com a ponta de uma colher.']]
])

export default function localizar(lote) {
  const trecho = trechos.get(lote)
  return trecho ? trecho[0] + ' · “' + trecho[1] + '”' : 'Este lote ainda não tem gravação.'
}
