# PJBL - Sistema de Gerenciamento de Coleção de Vinil

Projeto referente a matéria de Experiência Criativa: Inovando Colaborativamente, onde foi desenvolvido um sistema de gerenciamento de coleção de vinil. As principais tecnologias utilizadas foram React (Vite), Node.js, Express, MySQL e CSS.

Aluno: **Gustavo Tasca Lazzari**.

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

Basta importar o arquivo **sql/colecao_discos.sql** pelo MySQL Workbench (Server > Data Import).

> Se a senha do MySQL for diferente de *null*, abra o arquivo *backend/banco/conexao.js* e altere o campo password.

### 2. Backend

Abra um terminal na pasta backend e execute:

```
cd backend
npm install
node server.js
```

O servidor é iniciado na porta 3001.

### 3. Frontend

Abra outro terminal na pasta frontend e execute:

```
cd frontend
npm install
npm run dev
```

O frontend é iniciado em http://127.0.0.1:5173.

## Funcionalidades

- Listagem de discos com paginação
- Cadastro de novos discos (titulo, artista, genero, ano, gravadora, estado de conservação)
- Edicao de discos existentes
- Exclusao de discos com confirmacao
- Visualizacao detalhada de um disco
- Validacao de campos obrigatorios no frontend e no backend
- Mensagens de erro e sucesso para o usuario
