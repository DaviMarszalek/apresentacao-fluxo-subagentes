# Contrato dev-a x dev-b

| Arquivo | Dono | Regra |
|---|---|---|
| `src/erros.js` | dev-a | cria `ErroConflito` (409) |
| `src/services/reservas.service.js` | compartilhado | dev-a: seção "Criação e validações"; dev-b: seção "Consultas". EDITANDO/ok/LIBERADO |
| `src/routes/api.routes.js` | dev-b | rota da agenda; dev-a não mexe (409 sai pelo handler) |
| `public/*` | dev-b | tela da agenda; aviso de erro 409 só se a ux pedir (combinar) |
| `tests/conflito.test.js` | dev-a | Parte A |
| `tests/agenda.test.js` | dev-b | Parte B |

Sem função compartilhada: dev-a lê o store direto para o conflito; dev-b faz a própria consulta de agenda.
