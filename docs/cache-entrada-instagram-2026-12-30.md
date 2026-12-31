# Renovação do cache da abertura | 30/12/2026, 23h32 (Brasília)

A abertura do endereço principal e o link com parâmetros da bio retornavam o mesmo HTML do VPS (no-cache, Cloudflare DYNAMIC). Os arquivos JS, CSS, o worker e as imagens principais conferiam com a origem. Não foi possível atribuir a diferença relatada a uma versão antiga no servidor.

Ação operacional apenas na abertura: nova chave via `gw-entrada-48c7f796bc6ad3ce.js` e instalação com `cache:'reload'` em vez de `force-cache` para buscar os recursos públicos novamente. A ativação já remove as entradas anteriores de `gowild-entrada-`. HTML idêntico salvo a referência ao worker. Não houve limpeza global de CDN, alteração de layout, outros aplicativos ou dados dos visitantes. Não é necessário mudar a configuração padrão dos próximos builds.

- HTML anterior: `076ee27cbbc9fea35fd5a414d707ce61b06e3f839662fae4d6212dfa0624101b`.
- HTML atualizado: `9cbcf6e7fbac01738cd446a11fea9356117280ed6ad08bfaeb9b9d564da5bbe2`.
- Backup privado de HTML e worker anterior: `cache-entrada-20261231T023252Z`.

O domínio e o link da bio retornaram o HTML atualizado. Em Chrome isolado com perfil móvel e identificador de Instagram no Android, a chave anterior simulada foi removida, ficaram dez entradas na nova, e o botão “ENTRAR COM SOM” apareceu ao reabrir. Não testado no aparelho físico. O modo específico de abertura do Instagram no Android continua sem o efeito WebGL da transição e com espera limitada a 2,2 s para mídia.
