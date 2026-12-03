# Evidências — Parte A (conflito de horário)
ANTES: main @ f51c2d8 · DEPOIS: feat/conflito-e-agenda @ a53349f
Vídeos: [antes](../antes/video.webm) · [depois](depois/video.webm)

| Passo | Antes | Depois | Resultado |
|---|---|---|---|
| Reserva base Guaíba 10/12 09:00–10:00 | ![](../antes/a1-reserva-base.png) | ![](depois/a1-reserva-base.png) | igual nas duas versões |
| Reservar Guaíba 10/12 09:30–10:30 | ![](../antes/a2-resultado.png) | ![](depois/a2-resultado.png) | antes: "Reserva criada!" e duas reservas sobrepostas; agora: erro vermelho "A Sala Guaíba já está reservada das 09:00 às 10:00. Escolha outro horário ou outra sala.", tabela com 1 reserva, dados do formulário mantidos |

Critérios: A1 ok · A2 ok · A3 ok · A4 ok (D1: encostado não conflita; 10:00–11:00 e 08:00–09:00 → 201, 09:30–10:30 → 409). Reteste 1 @ 891197b: aprovado, PENDENTE removido, npm test 20/20.
Bordas testadas: mesmo horário exato (409), começa no meio (409), contém outra (409), outra sala (201), outro dia (201). Testes extras em tests/conflito.qa.test.js. npm test: tudo verde.
Pendências: nenhuma. Mensagem tem "ou outra sala" (decisão da UX), diferente do texto da spec.
