# Revisão de UX — conflito de horário e agenda do dia

Revisado em `public/index.html`, `public/app.js`, `public/agenda.js`, `public/style.css` (branch `feat/conflito-e-agenda`).
Textos conferidos contra `src/services/reservas.service.js`.

## Está bom
- Erro de conflito diz o que fazer e mantém os dados do formulário (nada é apagado no erro).
- Agenda abre em hoje, ordem cronológica, `HH:MM`, datas `DD/MM/AAAA` onde aparecem.
- Estado vazio ("Sala livre o dia todo. Pode reservar em qualquer horário.") e erro da agenda têm texto útil, em elemento próprio com `role="status"`.
- Título e responsável da agenda passam por `escapar()`.
- Cores só de `:root`.

## Ajustes necessários (bloqueiam o PR)
Nenhum.

## Ajustes desejáveis (viram pendência)
- **Texto do conflito com sala sem artigo "Sala"**: `reservas.service.js:76` monta "A Aquário já está reservada…", que está gramaticalmente errado (o nome da sala "Aquário" não é "Sala"). Sugestão: "Já existe reserva em {nome} das {HH:MM} às {HH:MM}. Escolha outro horário ou outra sala." Dev responsável: dev-a.
- **Agenda desatualizada após reservar**: depois de "Reserva criada!", `app.js` não recarrega a agenda; a pessoa vê o horário ainda livre. Sugestão: chamar `carregarAgenda()` logo após o sucesso no `submit` do formulário. Dev responsável: dev-b.
- **Telas de 360px (não verificado no navegador)**: o `.linha` do formulário (Data/Início/Fim) e o `.agenda-filtros` usam 2 ou 3 colunas fixas. Os campos de hora e data podem passar da largura do cartão. Sugestão: `@media (max-width: 480px) { .linha, .agenda-filtros { grid-template-columns: 1fr; } }` em `style.css`. Dev responsável: dev-b.
- **Corrida entre trocas rápidas de sala/data**: uma resposta antiga pode sobrescrever a mais nova. Baixo impacto nesta versão.
