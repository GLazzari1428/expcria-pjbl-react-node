const express = require('express');
const cors = require('cors');
const discosRotas = require('./rotas/discosRotas');

const app = express();
const PORTA = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/discos', discosRotas);

app.listen(PORTA, () => {
  console.log('Servidor rodando na porta ' + PORTA);
});
