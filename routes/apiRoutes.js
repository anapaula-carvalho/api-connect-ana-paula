const express = require('express');

const router = express.Router();

const apiController = require('../controllers/apiController');

router.get('/', apiController.home);

router.get('/usuarios', apiController.listarUsuarios);

router.get('/usuarios/:id', apiController.buscarUsuarioPorId);

router.post('/usuarios', apiController.cadastrarUsuario);

router.put('/usuarios/:id', apiController.atualizarUsuario);

router.delete('/usuarios/:id', apiController.excluirUsuario);

module.exports = router;