const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Manga = sequelize.define('Manga', {
    MangaID: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    Titulo: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    Sinopsis: {
        type: DataTypes.TEXT, // TEXT es mejor para textos largos que STRING
        allowNull: true
    },
    PortadaURL: {
        type: DataTypes.STRING(500),
        allowNull: true
    },
    Precio: {
        type: DataTypes.DECIMAL(10, 2), // 10 dígitos en total, 2 decimales
        allowNull: false
    },
    Stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    Tomo: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    FechaLanzamiento: {
        type: DataTypes.DATEONLY, // Solo fecha, sin hora
        allowNull: true
    },
    EsLanzamiento: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    EsRecomendado: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    Activo: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    }
}, {
    tableName: 'Mangas',
    timestamps: false
});

module.exports = Manga;