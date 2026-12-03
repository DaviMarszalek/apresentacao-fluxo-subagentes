// server.js
// Ponto de entrada: monta o Express, serve o front estático e a API.
// Exporta o `app` para os testes subirem o servidor numa porta aleatória.

const path = require('path');
const express = require('express');
const apiRoutes = require('./routes/api.routes');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/api', apiRoutes);

// Handler de erros: erros de domínio trazem `status`; o resto vira 500.
// (Express 4 captura exceções síncronas das rotas automaticamente.)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ erro: status === 500 ? 'Erro interno.' : err.message });
});

if (require.main === module) {
  const porta = process.env.PORT || 3000;
  app.listen(porta, () => {
    console.log(`Reserva de Salas rodando em http://localhost:${porta}`);
  });
}

module.exports = app;
