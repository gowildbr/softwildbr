// Lembrança Adiantada • simulação de leitura de um vale, sem efetuar resgate.
const emitidos = new Set(['CAN-01', 'CAN-02'])
const usados = new Set(['CAN-02'])

export default function consultar(codigo) {
  const vale = codigo.trim().toUpperCase()
  if (!emitidos.has(vale)) return 'Código fora deste lote.'
  if (usados.has(vale)) return 'Vale já utilizado. A segunda leitura não libera outra visita.'
  return 'Vale disponível para uma visita à oficina de cerâmica.'
}
