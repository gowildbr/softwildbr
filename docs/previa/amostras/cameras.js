// Dez Câmeras no Cerrado • estimativa sem áudio nem sobrecarga do contêiner.
export default function estimar(taxa) {
  const cameras = 10
  const segundos = 30 * 60
  const megabits = cameras * segundos * Number(taxa)
  const gigabytes = megabits / 8 / 1000
  return gigabytes.toLocaleString('pt-BR') + ' GB de vídeo · ' +
    (gigabytes / cameras).toLocaleString('pt-BR') + ' GB por câmera.'
}
