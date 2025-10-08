// app.js - Projeto 2: Servidor de Produtos
const express = require('express');
const app = express();
const PORT = 3002; // Porta 3002 para o Servidor de Produtos

// Rota de exemplo
app.get('/', (req, res) => {
  res.send('Servidor de Produtos rodando e pronto para receber pedidos! Ytilonascimento na área.');
});

// Iniciar o servidor
app.listen(PORT, () => {
  console.log(`#######################################`);
  console.log(`PROJETO 2: Servidor de Produtos rodando na porta ${PORT}`);
  console.log(`#######################################`);
});