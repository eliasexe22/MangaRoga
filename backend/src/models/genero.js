const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Genero = sequelize.define('Genero', {
    GeneroID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    Nombre: {
        type: DataTypes.STRING(50),
        allowNull: false
    }
}, {
    tableName: 'Generos',
    timestamps: false
});

module.exports = Genero;