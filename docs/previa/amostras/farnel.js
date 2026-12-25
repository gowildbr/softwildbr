// Farnel • simular a divisão de um lote de polpa em porções.
export default function planejar(gramas) {
  const porcao = 80
  const unidades = Math.floor(Number(gramas) / porcao)
  const sobra = Number(gramas) % porcao
  return unidades + ' picolés de ' + porcao + ' g · ' + sobra + ' g de polpa restante.'
}
