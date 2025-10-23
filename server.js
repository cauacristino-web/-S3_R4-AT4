
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;


app.get('/usuarios', (req, res) => {
  try {
    
    const filePath = path.join(__dirname, 'usuarios.json');

    
    const data = fs.readFileSync(filePath, 'utf-8');

    
    const usuarios = JSON.parse(data);

    
    res.status(200).json(usuarios);
  } catch (error) {
    console.error('Erro ao ler o arquivo:', error.message);
   
    res.status(500).json({ erro: 'Erro ao ler ou processar o arquivo de usuários.' });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
