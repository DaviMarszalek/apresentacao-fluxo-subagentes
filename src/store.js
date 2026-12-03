// store.js
// "Banco de dados" do app: um arquivo JSON em disco.
// É propositalmente simples — a demo é sobre os agentes, não sobre infraestrutura.
// Nos testes, a variável DB_PATH aponta para um arquivo temporário.

const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'db.json');

// Estado inicial: quatro salas e nenhuma reserva.
// Datas e horários são guardados como texto local no formato "AAAA-MM-DDTHH:MM"
// (sem fuso), o que permite comparar horários como strings.
const SEED = {
  salas: [
    { id: 1, nome: 'Sala Guaíba', capacidade: 8, recursos: ['TV', 'Quadro branco'] },
    { id: 2, nome: 'Sala Sinos', capacidade: 4, recursos: ['TV'] },
    { id: 3, nome: 'Sala Jacuí', capacidade: 12, recursos: ['Projetor', 'Videoconferência'] },
    { id: 4, nome: 'Aquário', capacidade: 2, recursos: [] }
  ],
  reservas: []
};

// Lê o banco inteiro. Se o arquivo ainda não existe, cria a partir do SEED.
function ler() {
  if (!fs.existsSync(DB_PATH)) {
    salvar(structuredClone(SEED));
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

// Grava o banco inteiro de volta no disco.
function salvar(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

// Volta ao estado inicial (usado nos testes).
function resetar() {
  salvar(structuredClone(SEED));
}

module.exports = { ler, resetar, salvar };
