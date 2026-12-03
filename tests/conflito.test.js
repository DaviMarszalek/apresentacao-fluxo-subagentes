// conflito.test.js
// Testes da Parte A: bloqueio de reserva em horário ocupado.

const { test, beforeEach, before, after } = require('node:test');
const assert = require('node:assert/strict');
const os = require('os');
const path = require('path');

process.env.DB_PATH = path.join(os.tmpdir(), `conflito-teste-${process.pid}.json`);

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

function reservar(dados) {
  return fetch(`${base}/reservas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });
}

const reservaExistente = {
  salaId: 1,
  titulo: 'Planning',
  responsavel: 'Luiz',
  inicio: '2026-12-10T09:00',
  fim: '2026-12-10T10:00'
};

test('[Parte A, critério 1] dado sala ocupada quando horário sobrepõe então 409 com mensagem e nada gravado', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, titulo: 'Outra', inicio: '2026-12-10T09:30', fim: '2026-12-10T10:30' });
  const corpo = await resposta.json();
  assert.equal(resposta.status, 409);
  assert.equal(corpo.erro, 'A Sala Guaíba já está reservada das 09:00 às 10:00. Escolha outro horário ou outra sala.');
  assert.equal(store.ler().reservas.length, 1);
});

test('[Parte A, critério 2] dado sala ocupada quando reservo outra sala no mesmo horário então 201', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, salaId: 2 });
  assert.equal(resposta.status, 201);
});

test('[Parte A, critério 3] dado sala ocupada quando reservo o mesmo horário em outro dia então 201', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, inicio: '2026-12-11T09:00', fim: '2026-12-11T10:00' });
  assert.equal(resposta.status, 201);
});

test('bloqueia reserva que termina no meio de outra na mesma sala', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, inicio: '2026-12-10T08:30', fim: '2026-12-10T09:30' });
  assert.equal(resposta.status, 409);
});

test('bloqueia reserva que contém outra na mesma sala', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, inicio: '2026-12-10T08:00', fim: '2026-12-10T11:00' });
  assert.equal(resposta.status, 409);
});

test('[Parte A, critério 4] dado reserva até 10:00 quando reservo a partir das 10:00 na mesma sala então 201', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, inicio: '2026-12-10T10:00', fim: '2026-12-10T11:00' });
  assert.equal(resposta.status, 201);
});

test('[Parte A, critério 4] dado reserva a partir das 09:00 quando reservo até 09:00 na mesma sala então 201', async () => {
  await reservar(reservaExistente);
  const resposta = await reservar({ ...reservaExistente, inicio: '2026-12-10T08:00', fim: '2026-12-10T09:00' });
  assert.equal(resposta.status, 201);
});
