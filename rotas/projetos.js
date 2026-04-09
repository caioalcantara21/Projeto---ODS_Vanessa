// ============================================================
// rotas/projetos.js — Rotas CRUD para projetos sociais
// Cada rota corresponde a uma operação do CRUD:
//   POST   /projetos        → Create (criar)
//   GET    /projetos        → Read   (listar todos)
//   GET    /projetos/:id    → Read   (buscar um)
//   PUT    /projetos/:id    → Update (atualizar)
//   DELETE /projetos/:id    → Delete (apagar)
// ============================================================

const express  = require('express');
const router   = express.Router();

// Importa as funções do Model para fazer as operações no banco
const Projeto = require('../models/Projeto');

// ============================================================
// POST /projetos — CRIAR um novo projeto (botão "Enviar")
// Os dados chegam do formulário HTML no req.body
// ============================================================
router.post('/', (req, res) => {
    const dados = req.body;

    // Validação básica: todos os campos são obrigatórios
    if (!dados.nome || !dados.valor || !dados.fornecedor) {
        return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios.' });
    }

    Projeto.criarProjeto(dados, (erro, resultado) => {
        if (erro) {
            console.error('Erro ao criar projeto:', erro);
            return res.status(500).json({ erro: 'Erro interno ao salvar projeto.' });
        }
        // Retorna o ID do projeto recém-criado
        res.status(201).json({ mensagem: 'Projeto criado com sucesso!', id: resultado.insertId });
    });
});

// ============================================================
// GET /projetos — LISTAR todos os projetos
// ============================================================
router.get('/', (req, res) => {
    Projeto.listarProjetos((erro, projetos) => {
        if (erro) {
            console.error('Erro ao listar projetos:', erro);
            return res.status(500).json({ erro: 'Erro ao buscar projetos.' });
        }
        res.json(projetos);
    });
});

// ============================================================
// GET /projetos/:id — BUSCAR um projeto pelo ID
// ============================================================
router.get('/:id', (req, res) => {
    const id = req.params.id;

    Projeto.buscarProjetoPorId(id, (erro, resultado) => {
        if (erro) return res.status(500).json({ erro: 'Erro ao buscar projeto.' });

        // Se não encontrou nenhum resultado
        if (resultado.length === 0) {
            return res.status(404).json({ erro: 'Projeto não encontrado.' });
        }
        res.json(resultado[0]);
    });
});

// ============================================================
// PUT /projetos/:id — ATUALIZAR um projeto existente
// ============================================================
router.put('/:id', (req, res) => {
    const id    = req.params.id;
    const dados = req.body;

    Projeto.atualizarProjeto(id, dados, (erro, resultado) => {
        if (erro) {
            console.error('Erro ao atualizar projeto:', erro);
            return res.status(500).json({ erro: 'Erro ao atualizar projeto.' });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Projeto não encontrado para atualizar.' });
        }
        res.json({ mensagem: 'Projeto atualizado com sucesso!' });
    });
});

// ============================================================
// DELETE /projetos/:id — DELETAR um projeto (botão "Apagar")
// ============================================================
router.delete('/:id', (req, res) => {
    const id = req.params.id;

    Projeto.deletarProjeto(id, (erro, resultado) => {
        if (erro) {
            console.error('Erro ao deletar projeto:', erro);
            return res.status(500).json({ erro: 'Erro ao deletar projeto.' });
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Projeto não encontrado para deletar.' });
        }
        res.json({ mensagem: 'Projeto deletado com sucesso!' });
    });
});

module.exports = router;
