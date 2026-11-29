const express = require('express');
const router = express.Router();
// 1. Asegúrate de importar obtenerMangaPorId
const { obtenerMangas, obtenerLanzamientos, buscarMangas, obtenerMangaPorId } = require('../controllers/manga.controller');

router.get('/', obtenerMangas);
router.get('/lanzamientos', obtenerLanzamientos);
router.get('/buscar', buscarMangas);
// 2. Esta es la ruta que debe estar al final
router.get('/:id', obtenerMangaPorId); 

module.exports = router;