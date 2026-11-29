const express = require('express');
const router = express.Router();
const { registrar, login } = require('../controllers/auth.controller');

// Ruta para registrar un usuario (POST /api/auth/registro)
router.post('/registro', registrar);

// Ruta para loguearse (POST /api/auth/login)
router.post('/login', login);

module.exports = router;