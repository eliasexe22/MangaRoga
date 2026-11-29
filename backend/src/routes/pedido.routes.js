const express = require('express');
const router = express.Router();
const { crearPedido } = require('../controllers/pedido.controller');

router.post('/crear', crearPedido);

module.exports = router;