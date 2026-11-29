const { Pedido, PedidoDetalle, Carrito, CarritoDetalle, Manga } = require('../models');

const crearPedido = async (req, res) => {
    try {
        const { UsuarioID } = req.body;

        // 1. Buscamos el carrito del usuario y sus items
        const carrito = await Carrito.findOne({
            where: { UsuarioID },
            include: [{ model: CarritoDetalle, include: [Manga] }]
        });

        if (!carrito || carrito.CarritoDetalles.length === 0) {
            return res.status(400).json({ mensaje: 'El carrito está vacío' });
        }

        // 2. Calculamos el total
        let total = 0;
        carrito.CarritoDetalles.forEach(item => {
            total += (item.Cantidad * item.PrecioUnitario);
        });

        // 3. Creamos el Pedido principal
        const nuevoPedido = await Pedido.create({
            UsuarioID,
            Total: total,
            Estado: 'Pendiente de Pago'
        });

        // 4. Guardamos los detalles y actualizamos el stock
        for (const item of carrito.CarritoDetalles) {
            // Guardar en PedidoDetalle
            await PedidoDetalle.create({
                PedidoID: nuevoPedido.PedidoID,
                MangaID: item.MangaID,
                Cantidad: item.Cantidad,
                PrecioUnitario: item.PrecioUnitario
            });

            // Descontar Stock
            const manga = await Manga.findByPk(item.MangaID);
            if (manga) {
                manga.Stock = manga.Stock - item.Cantidad;
                await manga.save();
            }
        }

        // 5. Vaciar el carrito del usuario
        await CarritoDetalle.destroy({ where: { CarritoID: carrito.CarritoID } });

        res.status(201).json({ mensaje: 'Pedido creado exitosamente', PedidoID: nuevoPedido.PedidoID });

    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al procesar el pedido' });
    }
};

module.exports = { crearPedido };