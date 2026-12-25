// Quem abriu a trilha? • índice de uma entrevista fictícia, em segundos.
const capitulos = [[0, 'O primeiro guia'], [46, 'A abertura da picada'], [112, 'A ponte depois da chuva']]

export default function marcar(segundos) {
  const tempo = Number(segundos)
  const [inicio, titulo] = capitulos.filter(([t]) => t <= tempo).at(-1)
  return titulo + ' · ' + (tempo - inicio) + ' s desde o início do capítulo.'
}
