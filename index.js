// index.js - Projeto 3: Servidor de Pedidos
const express = require('express');
const app = express();
const PORT = 3003; // Porta 3003 para o Servidor de Pedidos

// Rota de exemplo
app.get('/', (req, res) => {
  res.send('Servidor de Pedidos inicializado com sucesso! Ytilonascimento.');
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`#######################################`);
  console.log(`PROJETO 3: Servidor de Pedidos rodando na porta ${PORT}`);
  console.log(`#######################################`);
});