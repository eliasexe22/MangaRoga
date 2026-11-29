const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const PedidoDetalle = sequelize.define('PedidoDetalle', {
    PedidoDetalleID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    PedidoID: { type: DataTypes.INTEGER, allowNull: false },
    MangaID: { type: DataTypes.INTEGER, allowNull: false },
    Cantidad: { type: DataTypes.INTEGER, allowNull: false },
    PrecioUnitario: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
}, {
    tableName: 'PedidoDetalle',
    timestamps: false
});

module.exports = PedidoDetalle; // ESTA LÍNEA ES SUPREMAMENTE VITAL