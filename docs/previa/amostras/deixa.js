// É a sua deixa • a ação do público determina a próxima cena.
const cenas = {
  carta: 'Cena 02 · A carta tem seu nome. O carteiro quer saber quem mandou.',
  coreto: 'Cena 03 · A banda parou. O maestro põe a batuta na sua mão.',
  banco: 'Cena 04 · O sujeito ao lado abre o jornal. A manchete é sobre você.'
}

export default function avancar(acao) {
  return Object.hasOwn(cenas, acao) ? cenas[acao] : 'Aguardando a deixa.'
}
