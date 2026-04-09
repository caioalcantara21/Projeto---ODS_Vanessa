// cadastro.js — Envia o formulário para a API e redireciona para /lista

const formProjeto = document.getElementById('formProjeto');
const divMensagem = document.getElementById('mensagem');

formProjeto.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // Impede recarregar a página

    const btnEnviar = document.getElementById('btnEnviar');
    btnEnviar.textContent = 'Enviando...';
    btnEnviar.disabled = true;

    // Coleta os dados do formulário
    const dados = {
        nome:                formProjeto.nome.value.trim(),
        valor:               formProjeto.valor.value,
        descricao:           formProjeto.descricao.value.trim(),
        fornecedor:          formProjeto.fornecedor.value.trim(),
        email_fornecedor:    formProjeto.email_fornecedor.value.trim(),
        telefone_fornecedor: formProjeto.telefone_fornecedor.value.trim()
    };

    try {
        const resposta = await fetch('/projetos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });

        const resultado = await resposta.json();

        if (resposta.ok) {
            // Mostra mensagem de sucesso
            mostrarMensagem('Projeto cadastrado com sucesso! Redirecionando...', 'sucesso');

            // Aguarda 1.5s e redireciona para a aba de projetos
            setTimeout(() => {
                window.location.href = '/lista';
            }, 1500);
        } else {
            mostrarMensagem(resultado.erro || 'Erro ao salvar. Tente novamente.', 'erro');
            btnEnviar.textContent = 'Enviar Projeto';
            btnEnviar.disabled = false;
        }

    } catch (err) {
        console.error('Erro:', err);
        mostrarMensagem('Não foi possível conectar ao servidor.', 'erro');
        btnEnviar.textContent = 'Enviar Projeto';
        btnEnviar.disabled = false;
    }
});

function mostrarMensagem(texto, tipo) {
    divMensagem.textContent = texto;
    divMensagem.className = 'mensagem ' + tipo;
}
