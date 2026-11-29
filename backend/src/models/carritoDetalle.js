const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CarritoDetalle = sequelize.define('CarritoDetalle', {
    CarritoDetalleID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    CarritoID: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    MangaID: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    Cantidad: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1
    },
    PrecioUnitario: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'CarritoDetalle',
    timestamps: false
});

module.exports = CarritoDetalle;