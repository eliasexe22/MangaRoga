const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
    UsuarioID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    Nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    Email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true // No puede haber dos usuarios con el mismo correo
    },
    PasswordHash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    Telefono: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    Rol: {
        type: DataTypes.STRING(20),
        defaultValue: 'Cliente' // Por defecto serán clientes
    },
    Activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'Usuarios', // Nombre exacto de la tabla en SQL Server
    timestamps: false // No agregaremos columnas de fecha automáticas por ahora
});

module.exports = Usuario;