const express = require('express');
const router = express.Router();
const path = require('path');

// Rota da página inicial
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/index.html'));
});

// Rota da página de login
router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/login.html'));
});

module.exports = router;
// Rota para processar o login
router.post('/login', (req, res) => {
  const { user, pass } = req.body;

  // Simulação de verificação de usuário
  if (user === 'admin' && pass === '1234') {
    res.send(`<h2>Login bem-sucedido!</h2><p>Bem-vindo, ${user}.</p>/Voltar</a>`);
  } else {
    res.send(`<h2>Login falhou!</h2><p>Usuário ou senha incorretos.</p>/loginTentar novamente</a>`);
  }
});

