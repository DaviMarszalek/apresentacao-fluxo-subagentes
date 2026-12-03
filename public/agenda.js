// agenda.js
// Agenda do dia por sala. Usa `api()` e `escapar()` de app.js (carregado antes).

const elSelectAgendaSala = document.getElementById('agenda-sala');
const elInputAgendaData = document.getElementById('agenda-data');
const elAgendaDia = document.getElementById('agenda-dia');
const elAgendaMensagem = document.getElementById('agenda-mensagem');

// Data de hoje no formato AAAA-MM-DD, no horário local (toISOString usaria UTC).
function dataDeHoje() {
  const hoje = new Date();
  const mes = String(hoje.getMonth() + 1).padStart(2, '0');
  const dia = String(hoje.getDate()).padStart(2, '0');
  return `${hoje.getFullYear()}-${mes}-${dia}`;
}

function mostrarAgendaMensagem(texto, classe) {
  elAgendaMensagem.textContent = texto;
  elAgendaMensagem.className = classe;
}

function renderizarAgenda(reservas) {
  if (reservas.length === 0) {
    elAgendaDia.innerHTML = '';
    mostrarAgendaMensagem('Sala livre o dia todo. Pode reservar em qualquer horário.', 'vazio');
    return;
  }
  mostrarAgendaMensagem('', '');
  elAgendaDia.innerHTML = reservas
    .map(
      (r) =>
        `<li class="item-agenda">${r.inicio.slice(11)}–${r.fim.slice(11)} · ${escapar(r.titulo)} · ${escapar(r.responsavel)}</li>`
    )
    .join('');
}

// Busca a agenda da sala e data escolhidas e desenha na tela.
async function carregarAgenda() {
  if (!elSelectAgendaSala.value || !elInputAgendaData.value) return;
  mostrarAgendaMensagem('Carregando agenda…', '');
  try {
    const url = `/api/salas/${elSelectAgendaSala.value}/agenda?data=${elInputAgendaData.value}`;
    renderizarAgenda(await api(url));
  } catch (erro) {
    elAgendaDia.innerHTML = '';
    mostrarAgendaMensagem('Não foi possível carregar a agenda. Tente de novo.', 'erro');
  }
}

// Chamada por app.js quando as salas chegam: preenche o seletor e abre em hoje.
function iniciarAgenda(salas) {
  elSelectAgendaSala.innerHTML = salas
    .map((s) => `<option value="${s.id}">${escapar(s.nome)}</option>`)
    .join('');
  elInputAgendaData.value = dataDeHoje();
  carregarAgenda();
}

elSelectAgendaSala.addEventListener('change', carregarAgenda);
elInputAgendaData.addEventListener('change', carregarAgenda);
