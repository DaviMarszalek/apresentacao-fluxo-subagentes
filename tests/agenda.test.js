// agenda.test.js
// Testes da agenda do dia por sala (Parte B da especificação).

const { test, beforeEach, before, after } = require('node:test');
const assert = require('node:assert/strict');
const os = require('os');
const path = require('path');

// O banco precisa apontar para o arquivo temporário ANTES de carregar o app.
process.env.DB_PATH = path.join(os.tmpdir(), `agenda-teste-${process.pid}.json`);

const app = require('../src/server');
const store = require('../src/store');

let servidor;
let base;

before(async () => {
  servidor = app.listen(0);
  await new Promise((resolve) => servidor.once('listening', resolve));
  base = `http://127.0.0.1:${servidor.address().port}/api`;
});

after(() => servidor.close());

beforeEach(() => store.resetar());

// Grava reservas direto no banco, sem passar pela validação de conflito (que é da Parte A).
function gravarReservas(reservas) {
  const db = store.ler();
  reservas.forEach((reserva, indice) => {
    db.reservas.push({ id: indice + 1, titulo: 'Reunião', responsavel: 'Ana', ...reserva });
  });
  store.salvar(db);
}

test('[Parte B, critério 1] dado reservas em dias diferentes, quando consulto um dia, então vejo só as desse dia em ordem', async () => {
  gravarReservas([
    { salaId: 1, inicio: '2026-12-10T14:00', fim: '2026-12-10T15:00' },
    { salaId: 1, inicio: '2026-12-10T09:00', fim: '2026-12-10T10:00' },
    { salaId: 1, inicio: '2026-12-11T09:00', fim: '2026-12-11T10:00' },
    { salaId: 2, inicio: '2026-12-10T11:00', fim: '2026-12-10T12:00' }
  ]);

  const resposta = await fetch(`${base}/salas/1/agenda?data=2026-12-10`);
  const agenda = await resposta.json();

  assert.equal(resposta.status, 200);
  assert.deepEqual(
    agenda.map((reserva) => reserva.inicio),
    ['2026-12-10T09:00', '2026-12-10T14:00']
  );
});

test('[Parte B, critério 2] dado sala sem reservas no dia, quando consulto a agenda, então a lista vem vazia', async () => {
  const resposta = await fetch(`${base}/salas/1/agenda?data=2026-12-10`);

  assert.equal(resposta.status, 200);
  assert.deepEqual(await resposta.json(), []);
});

test('[Parte B, critério 3] dado sala inexistente, quando consulto a agenda, então recebo 404 em português', async () => {
  const resposta = await fetch(`${base}/salas/99/agenda?data=2026-12-10`);
  const corpo = await resposta.json();

  assert.equal(resposta.status, 404);
  assert.equal(corpo.erro, 'Sala 99 não encontrada.');
});

test('[Parte B, D2] dado consulta sem data, quando consulto a agenda, então recebo 400 pedindo a data', async () => {
  const resposta = await fetch(`${base}/salas/1/agenda`);
  const corpo = await resposta.json();

  assert.equal(resposta.status, 400);
  assert.equal(corpo.erro, 'Informe a data no formato AAAA-MM-DD.');
});

test('[Parte B, D2] dado data em formato inválido, quando consulto a agenda, então recebo 400', async () => {
  const resposta = await fetch(`${base}/salas/1/agenda?data=10/12/2026`);

  assert.equal(resposta.status, 400);
});
