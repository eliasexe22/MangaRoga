const { Op } = require('sequelize'); // Necesario para los filtros
const { Manga, Autor, Genero } = require('../models'); // Importamos todo arriba

// 1. Obtener todos los mangas
const obtenerMangas = async (req, res) => {
    try {
        const mangas = await Manga.findAll();
        res.json(mangas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener los mangas' });
    }
};

// 2. Obtener solo los lanzamientos
const obtenerLanzamientos = async (req, res) => {
    try {
        const lanzamientos = await Manga.findAll({ where: { EsLanzamiento: true } });
        res.json(lanzamientos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener los lanzamientos' });
    }
};

// 3. Buscar mangas con filtros
const buscarMangas = async (req, res) => {
    try {
        const { titulo, autor, genero, precioMin, precioMax } = req.query;
        let condiciones = {};

        if (titulo) {
            condiciones.Titulo = { [Op.like]: `%${titulo}%` };
        }

        if (precioMin || precioMax) {
            condiciones.Precio = {};
            if (precioMin) condiciones.Precio[Op.gte] = precioMin; 
            if (precioMax) condiciones.Precio[Op.lte] = precioMax; 
        }

        const includeOptions = [];
        if (autor) {
            includeOptions.push({ model: Autor, where: { Nombre: { [Op.like]: `%${autor}%` } } });
        } else {
            includeOptions.push({ model: Autor });
        }

        if (genero) {
            includeOptions.push({ model: Genero, where: { Nombre: { [Op.like]: `%${genero}%` } } });
        } else {
            includeOptions.push({ model: Genero });
        }

        const mangas = await Manga.findAll({
            where: condiciones,
            include: includeOptions
        });

        res.json(mangas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al buscar mangas' });
    }
};

// 4. Obtener un solo manga por su ID
// ... tus otras funciones ...

const obtenerMangaPorId = async (req, res) => {
    try {
        const { id } = req.params;
        const manga = await Manga.findByPk(id, {
            include: [Autor, Genero] 
        });

        if (!manga) {
            return res.status(404).json({ mensaje: 'Manga no encontrado' });
        }

        res.json(manga);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener el manga' });
    }
};

// ESTA LÍNEA ES LA MÁS IMPORTANTE:
module.exports = { obtenerMangas, obtenerLanzamientos, buscarMangas, obtenerMangaPorId };