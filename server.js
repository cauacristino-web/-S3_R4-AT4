const express = require('express');
const fs = require('fs/promises');

const app = express();
const PORT = 3000;

app.get('/usuarios', async (req, res) => {
  try {
    
    const data = await fs.readFile('usuarios.json', 'utf-8');
    const usuarios = JSON.parse(data);

    const { nome } = req.query;

    
    let resultado = usuarios;
    if (nome) {
      const termo = nome.toLowerCase();
      resultado = usuarios.filter((u) =>
        u.nome.toLowerCase().includes(termo)
      );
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
