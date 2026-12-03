# Especificação — conflito de horário e agenda do dia

## 1. Objetivo
Impedir que uma sala seja reservada em horário já ocupado e permitir ver a agenda do dia de cada sala para escolher um horário livre.
Fontes: pedido do humano + `docs/contexto-produto.md`.

## 2. Partes independentes

### Parte A — Bloqueio de conflito (backend)
Entrega: `criarReserva` recusa reserva que sobrepõe outra da mesma sala. Toca: `src/services/reservas.service.js`, `src/erros.js` (novo erro 409), testes. Sem mudança de rota.
- **A1** Dado a Sala Guaíba reservada das 09:00 às 10:00 em 10/12, quando crio reserva na Guaíba das 09:30 às 10:30 em 10/12, então recebo 409 com a mensagem "A Sala Guaíba já está reservada das 09:00 às 10:00. Escolha outro horário ou outra sala." (texto definido pela ux) e nada é gravado.
- **A2** Dado a mesma reserva da A1, quando crio reserva em outra sala das 09:00 às 10:00 em 10/12, então a reserva é criada (201).
- **A3** Dado a mesma reserva da A1, quando crio reserva na Guaíba das 09:00 às 10:00 em 11/12, então a reserva é criada (201).
- **A4** Dado a Guaíba reservada das 09:00 às 10:00, quando crio reserva na Guaíba das 10:00 às 11:00 no mesmo dia, então a reserva é criada (201). Decidido: fim exclusivo, horários podem encostar (D1 = A).

### Parte B — Agenda do dia por sala (endpoint + tela)
Entrega: consulta das reservas de uma sala em um dia, e tela para vê-las. Toca: `src/services/reservas.service.js` (nova função de consulta), `src/routes/api.routes.js`, `public/*`, testes.
Contrato sugerido: `GET /api/salas/:id/agenda?data=AAAA-MM-DD` → 200 `[reservas da sala nesse dia, ordenadas por início]`; 404 se a sala não existe.
- **B1** Dado a Guaíba com reservas às 09:00–10:00 e 14:00–15:00 em 10/12 e outra às 09:00–10:00 em 11/12, quando consulto a agenda da Guaíba em 10/12, então vejo só as duas reservas de 10/12, na ordem 09:00 e 14:00.
- **B2** Dado uma sala sem reservas em 10/12, quando consulto a agenda dela em 10/12, então vejo lista vazia e a tela diz que a sala está livre o dia todo.
- **B3** Dado uma sala que não existe, quando consulto a agenda, então recebo 404 com mensagem em português.

## 3. Pontos de contato
- `src/services/reservas.service.js`: A mexe em "Criação e validações", B em "Consultas". Mesmo arquivo, seções distintas: usar `EDITANDO`/`LIBERADO`.
- Ambos precisam do mesmo teste de "mesma sala e mesmo dia" (filtro por `salaId` + `inicio.slice(0,10)`): quem escrever primeiro expõe a função, o outro reaproveita (acordar no contrato de arquivo).
- `src/erros.js` (só A), `public/` (só B; ideal que a tela mostre o erro 409 da A).

## 4. Dúvidas em aberto
- **D1 (RESOLVIDA: opção A, não conflita)** Reserva que termina às 10:00 conflita com outra que começa às 10:00 na mesma sala?
  A) Não conflita (intervalos "fim exclusivo") — permite reuniões seguidas. B) Conflita — exige folga.
  Recomendo **A**: é o padrão de agendas e o contexto pede "resolver em menos de 30 segundos"; B bloquearia reuniões consecutivas legítimas.
- **D2** A agenda sem `data` na consulta: A) 400 pedindo a data; B) assume hoje. Recomendo **B** na tela (abre em hoje) e **A** na API (explícito, sem fuso). ux concorda; tela sempre envia a data. API sem `data` → 400 (assumido, pendência de PR se o team-lead não decidir).
- **D3** Pode reservar no passado (data/hora já passada)? A) permitir (hoje é assim); B) bloquear. Recomendo **A** (não está no pedido; vira pendência).
- **D4** A agenda mostra só reservas ou também os horários livres (e dentro de qual expediente)? Contexto não define expediente. Recomendo só reservas ocupadas + "livre o dia todo" quando vazia (B2). ux concorda; texto vazio: "Sala livre o dia todo. Pode reservar em qualquer horário."
- **D5** Reserva de uma mesma pessoa em duas salas no mesmo horário: permitida? Recomendo permitir (pedido fala só de sala).
