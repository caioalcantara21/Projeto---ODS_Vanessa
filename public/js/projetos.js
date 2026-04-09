// projetos.js — Busca, exibe, deleta e atualiza os projetos da API

let projetosGlobais = []; // Guarda os projetos localmente para facilitar a edição

document.addEventListener('DOMContentLoaded', carregarProjetos);

async function carregarProjetos() {
    const container = document.getElementById('tabelaContainer');

    try {
        const resposta = await fetch('/projetos');
        const projetos = await resposta.json();

        if (!Array.isArray(projetos) || projetos.length === 0) {
            container.innerHTML = `
                <div class="lista-vazia">
                    <p>Nenhum projeto cadastrado ainda.</p>
                    <a href="/cadastro" class="botao">Cadastrar primeiro projeto</a>
                </div>`;
            return;
        }

        projetosGlobais = projetos; // Salva na variável global

        let html = `
            <table class="projeto-table">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Valor (R$)</th>
                        <th>Fornecedor</th>
                        <th>E-mail</th>
                        <th>Telefone</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>`;

        projetos.forEach(p => {
            const valorFormatado = parseFloat(p.valor).toLocaleString('pt-BR', {
                style: 'currency', currency: 'BRL'
            });
            html += `
                <tr id="linha-${p.id}">
                    <td><strong>${p.nome}</strong></td>
                    <td>${valorFormatado}</td>
                    <td>${p.fornecedor}</td>
                    <td>${p.email_fornecedor}</td>
                    <td>${p.telefone_fornecedor}</td>
                    <td>
                        <button class="btn-edit" onclick="editarProjeto(${p.id})">Editar</button>
                        <button class="btn-del" onclick="deletarProjeto(${p.id})">Apagar</button>
                    </td>
                </tr>`;
        });

        html += '</tbody></table>';
        container.innerHTML = html;

    } catch (err) {
        console.error('Erro ao carregar projetos:', err);
        container.innerHTML = '<p style="color:#ff6b6b;padding:2rem;">Erro ao carregar projetos. Verifique se o servidor está rodando.</p>';
    }
}

// Transforma a linha da tabela em campos de input
function editarProjeto(id) {
    const projeto = projetosGlobais.find(p => p.id === id);
    if (!projeto) return;

    const linha = document.getElementById(`linha-${id}`);
    
    // Substitui o conteúdo da linha por inputs preenchidos com os dados atuais
    linha.innerHTML = `
        <td><input type="text" id="edit-nome-${id}" value="${projeto.nome}" style="width: 100%;"></td>
        <td><input type="number" step="0.01" id="edit-valor-${id}" value="${projeto.valor}" style="width: 100px;"></td>
        <td><input type="text" id="edit-fornecedor-${id}" value="${projeto.fornecedor}" style="width: 100%;"></td>
        <td><input type="email" id="edit-email-${id}" value="${projeto.email_fornecedor}" style="width: 100%;"></td>
        <td><input type="text" id="edit-telefone-${id}" value="${projeto.telefone_fornecedor}" style="width: 100px;"></td>
        <td>
            <button class="btn-save" onclick="salvarEdicao(${id})" style="background-color: #4CAF50; color: white;">Salvar</button>
            <button class="btn-cancel" onclick="carregarProjetos()" style="background-color: #ccc;">Cancelar</button>
        </td>
    `;
}

// Pega os dados dos inputs e envia para a API
async function salvarEdicao(id) {
    const nome = document.getElementById(`edit-nome-${id}`).value;
    const valor = document.getElementById(`edit-valor-${id}`).value;
    const fornecedor = document.getElementById(`edit-fornecedor-${id}`).value;
    const email_fornecedor = document.getElementById(`edit-email-${id}`).value;
    const telefone_fornecedor = document.getElementById(`edit-telefone-${id}`).value;

    const dadosAtualizados = {
        nome,
        valor,
        fornecedor,
        email_fornecedor,
        telefone_fornecedor
    };

    try {
        const resposta = await fetch(`/projetos/${id}`, {
            method: 'PUT', // Método HTTP para atualização
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosAtualizados)
        });

        if (resposta.ok) {
            // Se der certo, recarrega a tabela para mostrar os dados novos
            carregarProjetos();
        } else {
            const resultado = await resposta.json();
            alert('Erro ao atualizar: ' + (resultado.erro || 'Tente novamente.'));
        }
    } catch (err) {
        console.error('Erro ao salvar edição:', err);
        alert('Erro de conexão com o servidor.');
    }
}

async function deletarProjeto(id) {
    if (!confirm('Tem certeza que deseja apagar este projeto?')) return;

    try {
        const resposta = await fetch(`/projetos/${id}`, { method: 'DELETE' });
        
        if (resposta.ok) {
            const linha = document.getElementById(`linha-${id}`);
            linha.style.opacity = '0';
            linha.style.transition = 'opacity 0.3s';
            setTimeout(() => linha.remove(), 300);
            
            // Opcional: remover da array global também
            projetosGlobais = projetosGlobais.filter(p => p.id !== id);
        } else {
            const resultado = await resposta.json();
            alert('Erro: ' + resultado.erro);
        }
    } catch (err) {
        alert('Erro de conexão com o servidor.');
    }
}