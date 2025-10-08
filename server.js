// server.js - Projeto 1: Servidor de Usuários
const express = require('express');
const app = express();
const PORT = 3001; // Porta 3001 para o Servidor de Usuários

// Rota de exemplo
app.get('/', (req, res) => {
  res.send('Servidor de Usuários rodando! Bem-vindo(a) Ytilonascimento.');
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`#######################################`);
  console.log(`PROJETO 1: Servidor de Usuários rodando na porta ${PORT}`);
  console.log(`#######################################`);
});