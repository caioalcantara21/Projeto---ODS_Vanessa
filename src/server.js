// ============================================================
// server.js — Arquivo principal do servidor
// Projeto: IgualdadeApp — ODS 10 (Redução das Desigualdades)
// ============================================================

const express = require('express');
const path    = require('path');

// Importa as rotas — caminho correto: '../rotas/...' (uma pasta acima de src/)
const rotaProjetos = require('../rotas/projetos');
const rotaHome     = require('../rotas/home');

const app  = express();
const PORT = 3000;

// ============================================================
// MIDDLEWARES
// ============================================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve arquivos estáticos da pasta /public
app.use(express.static(path.join(__dirname, '..', 'public')));

// ============================================================
// ROTAS
// ============================================================

app.use('/', rotaHome);
app.use('/projetos', rotaProjetos);

// ============================================================
// INICIALIZAÇÃO DO SERVIDOR
// ============================================================
app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
});
