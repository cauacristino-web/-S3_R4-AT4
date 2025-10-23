const express = require('express');
const fs = require('fs/promises');

const app = express();
const PORT = 3000;


app.get('/eventos', async (req, res) => {
  try {
   
    const data = await fs.readFile('eventos.json', 'utf-8');
    const eventos = JSON.parse(data);

    const { data: dataFiltro } = req.query;

    let resultado = eventos;

   
    if (dataFiltro) {
      resultado = eventos.filter(e => e.data === dataFiltro);
    }

    res.status(200).json(resultado);
  } catch (error) {
    console.error('Erro ao ler o arquivo:', error);
    res.status(500).json({ erro: 'Erro ao processar a requisição.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
