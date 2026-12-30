# Oficina, Campo e Bancada — 30/12/2026

A publicação preserva a cena da gruta azul e a galeria sem espaçamento. Não altera fotografias, textos, órbitas, efeitos de som, nem a seção Como essa bagunça funciona.

## Oficina

Durante a primeira abertura, a altura dinâmica da fala do Bento mudava o `bottom` do bloco `.historia` e provocava um movimento visível de até 57 px. A reserva de altura é estável (190 px), descontada pela escala da prancheta, e a transição de `bottom` foi removida. O convite mantém seu conteúdo; mensagens longas têm rolagem interna e começam pelo início. Inter é pré-carregada antes da entrada.

## Campo/Bancada

Os tópicos de ambos os painéis começam fechados; continuam interativos. Números e ícones de expansão ficam ocultos apenas nos painéis `#atividades-0` e `#atividades-1`, com o conteúdo alinhado ao título. A seção de processo não mudou.

## Convite

CTA Me conta seu projeto: azul elétrico `#2341ee`, texto e seta claros `#fffdf8`, hover `#1539b6`. O sinal `+` anterior ao nome da marca na fala não é exibido.

## Validação

Testes de navegação isolados em 1366×768, 390×844, 844×390 e 320×568 confirmaram deslocamento zero durante a fala, tópicos fechados e abertura manual, inclusive simulando mensagens longas. A origem e o domínio público foram verificados após a publicação por hashes. Para evitar regressão, preservar essas regras na próxima compilação da fonte do site.
