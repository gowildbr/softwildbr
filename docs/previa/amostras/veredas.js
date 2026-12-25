// Caminho das Veredas • cruzar relatos fictícios de maturação e disponibilidade.
const registros = [
  { ponto: 'Pomar do vale', madura: true, dias: ['sabado'] },
  { ponto: 'Quintal da serra', madura: false, dias: ['sabado', 'domingo'] },
  { ponto: 'Sítio da ponte', madura: true, dias: ['domingo'] }
]

export default function escolher(dia) {
  return registros.filter(r => r.madura && r.dias.includes(dia))
    .map(r => r.ponto).join(' · ') || 'Nenhuma parada confirmada para esse dia.'
}
