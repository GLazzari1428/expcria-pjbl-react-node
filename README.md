# PJBL - Sistema de Gerenciamento de Coleção de Vinil

Sistema web para gerenciamento de uma colecao de discos de vinil. Permite cadastrar, listar, visualizar, editar e excluir discos.

Desenvolvido por Gustavo Tasca Lazzari.

## Tecnologias

Frontend: React (Vite), React Router DOM, CSS puro
Backend: Node.js, Express, mysql2, cors
Banco de dados: MySQL

## Estrutura do Projeto

```
expcria-pjbl/
  backend/         Servidor Node.js com Express
    banco/         Arquivo de conexao com o MySQL
    controladores/ Logica de cada operacao do CRUD
    rotas/         Definicao dos endpoints da API
    server.js      Ponto de entrada do servidor
  frontend/        Aplicacao React (Vite)
    src/
      componentes/ Componentes reutilizaveis (Cabecalho, Rodape, etc.)
      paginas/     Telas da aplicacao (Lista, Formulario, Detalhes)
      servicos/    Funcoes de comunicacao com a API
  sql/             Script SQL para criacao do banco e dados de exemplo
```

## Como Rodar

### 1. Banco de Dados

Tenha o MySQL instalado e rodando. Abra o terminal do MySQL ou um cliente como o MySQL Workbench e execute o script:

```
source caminho/para/sql/colecao_discos.sql
```

Ou importe o arquivo sql/colecao_discos.sql pelo MySQL Workbench (Server > Data Import).

Se a senha do seu MySQL for diferente de vazio, abra o arquivo backend/banco/conexao.js e altere o campo password.

### 2. Backend

Abra um terminal na pasta backend e execute:

```
npm install
node server.js
```

O servidor vai iniciar na porta 3001.

### 3. Frontend

Abra outro terminal na pasta frontend e execute:

```
npm install
npm run dev
```

O frontend vai iniciar em http://127.0.0.1:5173.

## Funcionalidades

- Listagem de discos com paginacao
- Cadastro de novos discos (titulo, artista, genero, ano, gravadora, estado de conservacao)
- Edicao de discos existentes
- Exclusao de discos com confirmacao
- Visualizacao detalhada de um disco
- Validacao de campos obrigatorios no frontend e no backend
- Mensagens de erro e sucesso para o usuario
