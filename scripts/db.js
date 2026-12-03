// scripts/db.js
// Utilitário do "banco" (arquivo JSON) para ambiente de desenvolvimento e demo.
//
// Uso:
//   npm run db:reset   → volta ao estado inicial (salas, nenhuma reserva)
//   npm run db:seed    → estado inicial + reservas de exemplo para AMANHÃ
//   npm run db:status  → mostra onde está o banco e quantos registros tem
//
// As reservas de exemplo são sempre geradas para o dia seguinte, para a demo
// nunca depender de uma data fixa que já passou.

const store = require('../src/store');

// Data de amanhã no formato AAAA-MM-DD, no horário local da máquina.
function amanha() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

// Reservas de exemplo pensadas para os testes de conflito e de agenda:
// a Sala Guaíba tem horários encostados (09–10 e 10–11) e um intervalo livre à tarde.
function reservasDeExemplo() {
  const data = amanha();
  return [
    { id: 1, salaId: 1, titulo: 'Daily do time de dev', responsavel: 'Ana', inicio: `${data}T09:00`, fim: `${data}T10:00` },
    { id: 2, salaId: 1, titulo: 'Refinamento', responsavel: 'Bruno', inicio: `${data}T10:00`, fim: `${data}T11:00` },
    { id: 3, salaId: 1, titulo: 'Reunião com cliente', responsavel: 'Carla', inicio: `${data}T15:00`, fim: `${data}T16:30` },
    { id: 4, salaId: 3, titulo: 'Treinamento', responsavel: 'Diego', inicio: `${data}T14:00`, fim: `${data}T17:00` }
  ];
}

function resetar() {
  store.resetar();
  console.log('Banco resetado: salas cadastradas, nenhuma reserva.');
}

function popular() {
  store.resetar();
  const db = store.ler();
  db.reservas = reservasDeExemplo();
  store.salvar(db);
  console.log(`Banco populado com ${db.reservas.length} reservas para ${amanha()}.`);
}

function status() {
  const db = store.ler();
  console.log(`Arquivo: ${process.env.DB_PATH || 'data/db.json'}`);
  console.log(`Salas: ${db.salas.length} | Reservas: ${db.reservas.length}`);
}

const comandos = { reset: resetar, seed: popular, status };
const comando = process.argv[2];

if (!comandos[comando]) {
  console.error('Uso: node scripts/db.js <reset|seed|status>');
  process.exit(1);
}

comandos[comando]();
