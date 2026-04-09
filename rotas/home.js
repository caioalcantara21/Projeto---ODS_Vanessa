const express = require('express');
const router  = express.Router();
const path    = require('path');

// As páginas HTML ficam em /pages (na raiz do projeto)
// __dirname aqui é /rotas, então subimos uma pasta com '..'
router.get('/',         (req, res) => res.sendFile(path.join(__dirname, '..', 'pages', 'index.html')));
router.get('/sobre',    (req, res) => res.sendFile(path.join(__dirname, '..', 'pages', 'sobre.html')));
router.get('/cadastro', (req, res) => res.sendFile(path.join(__dirname, '..', 'pages', 'cadastro.html')));
router.get('/lista',    (req, res) => res.sendFile(path.join(__dirname, '..', 'pages', 'projetos.html')));

module.exports = router;
