// ============================================================
// models/Projeto.js — Model da tabela 'projetos'
// Um Model é responsável por toda a comunicação com o banco.
// Aqui ficam as queries SQL organizadas em funções.
// ============================================================

// Importa a conexão com o banco
const db = require('../src/connection/connectdb');

// ============================================================
// CREATE — Insere um novo projeto no banco de dados
// Recebe um objeto com todos os campos do formulário
// ============================================================
const criarProjeto = (dados, callback) => {
    const sql = `
        INSERT INTO projetos 
            (nome, valor, descricao, fornecedor, email_fornecedor, telefone_fornecedor)
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    // Os '?' são substituídos pelos valores abaixo (evita SQL Injection)
    const valores = [
        dados.nome,
        dados.valor,
        dados.descricao,
        dados.fornecedor,
        dados.email_fornecedor,
        dados.telefone_fornecedor
    ];
    db.query(sql, valores, callback);
};

// ============================================================
// READ — Busca todos os projetos cadastrados
// ============================================================
const listarProjetos = (callback) => {
    const sql = 'SELECT * FROM projetos ORDER BY id DESC';
    db.query(sql, callback);
};

// ============================================================
// READ (um) — Busca um projeto pelo ID
// ============================================================
const buscarProjetoPorId = (id, callback) => {
    const sql = 'SELECT * FROM projetos WHERE id = ?';
    db.query(sql, [id], callback);
};

// ============================================================
// UPDATE — Atualiza os dados de um projeto existente
// ============================================================
const atualizarProjeto = (id, dados, callback) => {
    const sql = `
        UPDATE projetos SET
            nome                = ?,
            valor               = ?,
            descricao           = ?,
            fornecedor          = ?,
            email_fornecedor    = ?,
            telefone_fornecedor = ?
        WHERE id = ?
    `;
    const valores = [
        dados.nome,
        dados.valor,
        dados.descricao,
        dados.fornecedor,
        dados.email_fornecedor,
        dados.telefone_fornecedor,
        id
    ];
    db.query(sql, valores, callback);
};

// ============================================================
// DELETE — Remove um projeto pelo ID
// ============================================================
const deletarProjeto = (id, callback) => {
    const sql = 'DELETE FROM projetos WHERE id = ?';
    db.query(sql, [id], callback);
};

// Exporta todas as funções para uso nas rotas
module.exports = {
    criarProjeto,
    listarProjetos,
    buscarProjetoPorId,
    atualizarProjeto,
    deletarProjeto
};
