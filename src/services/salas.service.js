// salas.service.js
// Regras ligadas às salas. Hoje só consulta; salas são fixas (vêm do SEED).

const store = require('../store');
const { ErroNaoEncontrado } = require('../erros');

// Lista todas as salas cadastradas.
function listarSalas() {
  return store.ler().salas;
}

// Busca uma sala pelo id ou lança 404.
function buscarSala(id) {
  const sala = store.ler().salas.find((s) => s.id === Number(id));
  if (!sala) {
    throw new ErroNaoEncontrado(`Sala ${id} não encontrada.`);
  }
  return sala;
}

module.exports = { buscarSala, listarSalas };
