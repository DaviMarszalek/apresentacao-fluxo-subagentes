// reservas.test.js
// Testes da API com o test runner nativo do Node (node --test) e fetch nativo.
// Cada teste roda com um banco limpo num arquivo temporário.

const { test, beforeEach, before, after } = require('node:test');
const assert = require('node:assert/strict');
const os = require('os');
const path = require('path');

// O banco precisa apontar para o arquivo temporário ANTES de carregar o app.
process.env.DB_PATH = path.join(os.tmpdir(), `reservas-teste-${process.pid}.json`);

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

// Atalho para criar reserva via POST.
function reservar(dados) {
  return fetch(`${base}/reservas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });
}

const reservaValida = {
  salaId: 1,
  titulo: 'Planning',
  responsavel: 'Luiz',
  inicio: '2026-12-10T09:00',
  fim: '2026-12-10T10:00'
};

test('lista as salas cadastradas', async () => {
  const resposta = await fetch(`${base}/salas`);
  const salas = await resposta.json();
  assert.equal(resposta.status, 200);
  assert.equal(salas.length, 4);
});

test('cria uma reserva válida', async () => {
  const resposta = await reservar(reservaValida);
  const reserva = await resposta.json();
  assert.equal(resposta.status, 201);
  assert.equal(reserva.id, 1);
  assert.equal(reserva.titulo, 'Planning');

  const lista = await (await fetch(`${base}/reservas`)).json();
  assert.equal(lista.length, 1);
});

test('rejeita fim antes do início', async () => {
  const resposta = await reservar({ ...reservaValida, fim: '2026-12-10T08:00' });
  assert.equal(resposta.status, 400);
});

test('rejeita reserva que atravessa dias', async () => {
  const resposta = await reservar({ ...reservaValida, fim: '2026-12-11T10:00' });
  assert.equal(resposta.status, 400);
});

test('rejeita sala inexistente', async () => {
  const resposta = await reservar({ ...reservaValida, salaId: 99 });
  assert.equal(resposta.status, 404);
});

test('rejeita campos obrigatórios em branco', async () => {
  const resposta = await reservar({ ...reservaValida, titulo: '   ' });
  assert.equal(resposta.status, 400);
});
