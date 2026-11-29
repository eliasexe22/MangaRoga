const sequelize = require('../config/database');
const Usuario = require('./usuario');
const Autor = require('./autor');
const Genero = require('./genero');
const Manga = require('./manga');
const Carrito = require('./carrito');
const CarritoDetalle = require('./carritoDetalle');
const Pedido = require('./pedido'); // Asegúrate que el archivo sea pedido.js
const PedidoDetalle = require('./pedidoDetalle'); // Asegúrate que el archivo sea pedidoDetalle.js

// Relaciones de Catálogo
Manga.belongsTo(Autor, { foreignKey: 'AutorID' });
Manga.belongsTo(Genero, { foreignKey: 'GeneroID' });
Autor.hasMany(Manga, { foreignKey: 'AutorID' });
Genero.hasMany(Manga, { foreignKey: 'GeneroID' });

// Relaciones del Carrito
Usuario.hasOne(Carrito, { foreignKey: 'UsuarioID' });
Carrito.belongsTo(Usuario, { foreignKey: 'UsuarioID' });
Carrito.hasMany(CarritoDetalle, { foreignKey: 'CarritoID' });
CarritoDetalle.belongsTo(Carrito, { foreignKey: 'CarritoID' });
CarritoDetalle.belongsTo(Manga, { foreignKey: 'MangaID' });

// Relaciones de Pedidos
Usuario.hasMany(Pedido, { foreignKey: 'UsuarioID' });
Pedido.belongsTo(Usuario, { foreignKey: 'UsuarioID' });
Pedido.hasMany(PedidoDetalle, { foreignKey: 'PedidoID' });
PedidoDetalle.belongsTo(Pedido, { foreignKey: 'PedidoID' });
PedidoDetalle.belongsTo(Manga, { foreignKey: 'MangaID' }); 

module.exports = { 
    sequelize, 
    Usuario, 
    Autor, 
    Genero, 
    Manga, 
    Carrito, 
    CarritoDetalle, 
    Pedido, 
    PedidoDetalle 
};