const { Carrito, CarritoDetalle, Manga } = require('../models');

// 1. AÑADIR UN MANGA AL CARRITO
const agregarAlCarrito = async (req, res) => {
    try {
        const { UsuarioID, MangaID, Cantidad } = req.body;

        // Verificamos que el manga exista
        const manga = await Manga.findByPk(MangaID);
        if (!manga) return res.status(404).json({ mensaje: 'Manga no encontrado' });

        // Buscamos si el usuario ya tiene un carrito, si no, lo creamos
        let [carrito] = await Carrito.findOrCreate({
            where: { UsuarioID }
        });

        // Buscamos si el manga ya está en el carrito
        let detalle = await CarritoDetalle.findOne({
            where: { CarritoID: carrito.CarritoID, MangaID }
        });

        if (detalle) {
            // Si ya existe, sumamos la cantidad
            detalle.Cantidad += Cantidad || 1;
            await detalle.save();
        } else {
            // Si no existe, lo creamos
            await CarritoDetalle.create({
                CarritoID: carrito.CarritoID,
                MangaID,
                Cantidad: Cantidad || 1,
                PrecioUnitario: manga.Precio // Guardamos el precio actual
            });
        }

        res.json({ mensaje: 'Manga añadido al carrito exitosamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al añadir al carrito' });
    }
};

// 2. OBTENER EL CARRITO DE UN USUARIO
const obtenerCarrito = async (req, res) => {
    try {
        const { usuarioId } = req.params;

        const carrito = await Carrito.findOne({
            where: { UsuarioID: usuarioId },
            include: [{
                model: CarritoDetalle,
                include: [Manga] // Traemos los datos del manga (título, portada, etc.)
            }]
        });

        if (!carrito) {
            return res.json({ CarritoDetalles: [] }); // Si no tiene carrito, devolvemos uno vacío
        }

        res.json(carrito);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al obtener el carrito' });
    }
};

// 3. ELIMINAR UN ITEM DEL CARRITO
const eliminarDelCarrito = async (req, res) => {
    try {
        const { detalleId } = req.params;

        const detalle = await CarritoDetalle.findByPk(detalleId);
        if (!detalle) return res.status(404).json({ mensaje: 'Item no encontrado' });

        await detalle.destroy();
        res.json({ mensaje: 'Item eliminado del carrito' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar del carrito' });
    }
};

module.exports = { agregarAlCarrito, obtenerCarrito, eliminarDelCarrito };