# IgualdadeApp 🌍
**Sistema Web de Gestão de Projetos Sociais**

Projeto desenvolvido com o propósito de se alinhar ao **ODS 10 (Redução das Desigualdades)** da ONU, que compõe as metas da Agenda 2030. 

Este repositório é fruto da disciplina de Desenvolvimento Back-End do curso de Análise e Desenvolvimento de Sistemas (3º Período) da UNINASSAU — Recife/PE (Período 2026.1).

## 👨‍💻 A Equipe
Quem fez o código acontecer:
* **Caio Alcântara** | Matrícula: 01841899
* **Alessandro Daniel** | Matrícula: 01849871
* **Rafael Tavares** | Matrícula: 01848320
* **Victor Moisés** | Matrícula: 01835572

## 🎯 Sobre o Projeto
O IgualdadeApp é um sistema web focado em cadastrar, gerenciar e dar visibilidade a projetos sociais voltados à redução das desigualdades. A ideia é permitir o registro detalhado dessas iniciativas, guardando informações de investimento, impacto esperado e dados dos parceiros responsáveis.

Para dar um panorama do cenário global, nós conectamos o sistema à **API pública do World Bank (PIP)**. Com isso, conseguimos trazer e exibir em tempo real o Índice Gini e dados de desigualdade de mais de 170 países.

## 🛠️ Tecnologias e Arquitetura
Estruturamos o projeto utilizando o padrão MVC simplificado:

**Back-end & Dados:**
* **Node.js** com **Express.js**: Para levantar nosso servidor, gerenciar rotas e middlewares.
* **MySQL & MySQL2**: Nosso banco de dados relacional e a biblioteca de conexão.
* **Nodemon**: Para automatizar o reload do servidor no desenvolvimento.

**Front-end & APIs:**
* **HTML5, CSS3 & JavaScript (puro)**: Interfaces responsivas baseadas na paleta de cores do ODS 10, com requisições via Fetch API.
* **World Bank PIP API**: Integração de dados abertos sem necessidade de chave de acesso.

## ✨ Funcionalidades
* **Gestão (CRUD)**: Cadastro, listagem e exclusão de projetos operacionais (Create, Read, Delete). 
* **Atualização (Update) em andamento**: A rota PUT (`/projetos/:id`) já está validada no back-end, aguardando a finalização da interface no front-end.
* **Dashboard Global de Desigualdade**: Painel dinâmico no cadastro que consome a API do Banco Mundial para trazer o Índice Gini atualizado por país.

## 🚀 Como Executar Localmente

1. Certifique-se de ter o **Node.js** (versão 18+) instalado e o **MySQL Server** rodando na porta 3306.
2. Abra o MySQL Workbench, vá em *File > Open SQL Script*, selecione o arquivo `banco.sql` na raiz do projeto e execute.
3. Vá até o arquivo `src/connection/connectdb.js` e preencha com o usuário e senha do seu banco de dados local.
4. No terminal, na pasta do projeto, rode `npm install` para baixar as dependências.
5. Suba o servidor de desenvolvimento rodando `npm run dev`.
6. Acesse no navegador: `http://localhost:3000`.

---
*IgualdadeAPP | Recife, Pernambuco | Todos os direitos reservados ® 2026*