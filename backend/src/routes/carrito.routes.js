const express = require('express');
const router = express.Router();
const { agregarAlCarrito, obtenerCarrito, eliminarDelCarrito } = require('../controllers/carrito.controller');

router.post('/agregar', agregarAlCarrito); // POST http://localhost:3000/api/carrito/agregar
router.get('/:usuarioId', obtenerCarrito); // GET http://localhost:3000/api/carrito/1
router.delete('/item/:detalleId', eliminarDelCarrito); // DELETE http://localhost:3000/api/carrito/item/1

module.exports = router;