const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pedido = sequelize.define('Pedido', {
    PedidoID: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    UsuarioID: { type: DataTypes.INTEGER, allowNull: false },
    Total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    Estado: { type: DataTypes.STRING(50), defaultValue: 'Pendiente de Pago' }
}, {
    tableName: 'Pedidos',
    timestamps: true // Esto añadirá automáticamente createdAt y updatedAt (para saber la fecha)
});

module.exports = Pedido;