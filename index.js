const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('servidor Rodando :)');
});

app.get('api/mensagem', (req, res) => {
  res.json({
    mensagem: 'API Funcionando!',
  });
});

app.listen(3000, () => {
  console.log('Servidor Rodando');
});
