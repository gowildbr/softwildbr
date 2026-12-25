// Estrada • a validade é uma hipótese de teste, sem dados reais de tráfego.
export default function verificar(horas) {
  const limite = 12
  const restante = limite - Number(horas)
  return restante > 0
    ? 'Relato de atoleiro visível por mais ' + restante + ' h.'
    : 'Relato arquivado. Pedir nova confirmação a quem passou por lá.'
}
