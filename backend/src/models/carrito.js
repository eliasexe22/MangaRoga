const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Carrito = sequelize.define('Carrito', {
    CarritoID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    UsuarioID: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true // Un usuario solo tiene un carrito activo a la vez
    }
}, {
    tableName: 'Carrito',
    timestamps: false
});

module.exports = Carrito;