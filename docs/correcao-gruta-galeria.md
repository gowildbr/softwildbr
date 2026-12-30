# Correção visual — cena da gruta e galeria

Publicada em 30/12/2026 em [gowildbrasil.com](https://gowildbrasil.com/).

- Na cena C83 (gruta), as faixas da pergunta e da resposta permanecem azuis, inclusive à noite. A configuração geral de horário e as demais cenas não foram alteradas.
- A galeria de Estranhar usa espaçamento zero entre imagens, tanto no desktop quanto nos dispositivos móveis.

## Ajustes a preservar nas próximas versões

`src/oficina/oficina.css`

```css
#oficina[data-cena=C83] #pergunta span,
#oficina[data-cena=C83] .historia p {
  background: var(--azul);
  color: var(--claro);
  text-shadow: none;
}
#oficina[data-cena=C83][data-retrato=true] #pergunta span { padding-inline: .2em; }
#oficina[data-cena=C83][data-retrato=true] .historia p { padding: .18em .32em; }
```

`src/estranhar/estranhar.css`: definir `--espaco: 0px` em `#estranhar`, preservando as outras propriedades.

## Validação

O pacote de correção passou em 115 testes no ambiente de preparação. A publicação atualizou apenas o HTML de entrada, o CSS e a referência de cache correspondente; o JavaScript principal permaneceu intacto. A origem e o domínio público foram conferidos após a publicação. A fonte original do projeto não está neste repositório de documentação; aplicar as regras acima na próxima geração para evitar regressão.
