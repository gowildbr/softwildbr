# Correção da abertura no Instagram

Publicada em 30/12/2026, a partir do pacote Go-Wild-Instagram-VPS preparado no trabalho Correção do site Go Wild.

## Escopo

A primeira tela deve continuar visível antes da montagem da aplicação. A recuperação de falhas de mídia, histórico e armazenamento evita impedir a abertura; se a aplicação não montar após oito segundos, o usuário pode solicitar nova tentativa em modo leve, sem recarga automática. No navegador interno do Instagram no Android, a espera por mídia é limitada a 2,2 segundos. As demais experiências preservam WebGL quando disponível, com proteção contra animação interrompida. CSS, fotografias, sons, APIs e demais páginas não foram alterados nesta implantação.

## Verificação

- Pacote com todos os checksums conferidos.
- Compilação e 121 testes aprovados no trabalho de origem; cenário restrito de entrada no Instagram simulado novamente com montagem e botão disponíveis.
- Implantação incremental com backup do HTML anterior e substituição atômica; origem e domínio público conferidos.
- A validação no navegador interno do Instagram em um aparelho real está pendente.

Versão anterior do HTML: `4fa7fb4515929803a52df7cb16103bf4d1fc0d2d0e43f30557179a5208aac9b2`.

Versão publicada do HTML: `c216d76d3926221928e9d33da5c6cdf47e45d890982d93c21c1528c75bc3d11a`.
