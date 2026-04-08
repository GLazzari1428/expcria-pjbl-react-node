const mysql = require('mysql2');

const conexao = mysql.createConnection({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'colecao_discos'
});

conexao.connect((erro) => {
  if (erro) {
    console.error('Erro ao conectar no banco de dados:', erro.message);
    return;
  }
  console.log('Conectado ao banco de dados MySQL.');
});

module.exports = conexao;
