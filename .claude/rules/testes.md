---
paths:
  - "**/tests/**"
---

# Padrões de testes

## Ferramentas
- Só `node:test` e `node:assert/strict`. Sem Jest, Mocha, Supertest.
- Testes de API sobem o `app` numa porta aleatória e usam `fetch` (veja `tests/reservas.test.js`).
- Banco isolado: `process.env.DB_PATH` aponta para arquivo temporário **antes** do `require` do app,
  e `store.resetar()` roda no `beforeEach`.

## Organização
- Um arquivo por área: `tests/reservas.test.js`, `tests/agenda.test.js`, `tests/conflito.test.js`.
  Arquivo novo para funcionalidade nova evita dois devs editando o mesmo teste.
- Agrupe com `describe` por funcionalidade quando o arquivo tiver mais de um assunto.
- Helpers de dados (`reservaValida`, `reservar()`) no topo do arquivo.

## Nome do teste
Descreve o comportamento, em português, legível para quem não programa:
- Bom: `'bloqueia reserva que começa no meio de outra na mesma sala'`
- Ruim: `'teste conflito 2'`

Para critério de aceite da especificação, use o formato:
`'[Parte A, critério 2] dado ... quando ... então ...'`

## Um comportamento por teste
- Prepara → executa uma ação → verifica.
- Verifique o **status HTTP e o conteúdo** (a mensagem de erro, o item na lista), não só o status.

## O que sempre cobrir em regras de horário
- Sobreposição parcial (início no meio, fim no meio).
- Uma reserva contendo a outra.
- Horários encostados (fim de uma = início da outra) — conforme a decisão registrada em `docs/decisoes.md`.
- Mesma faixa em sala diferente e em dia diferente (não pode bloquear).

## Regressão
Todo bug encontrado pelo QA vira um teste que falha antes da correção e passa depois.
