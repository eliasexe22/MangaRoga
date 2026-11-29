const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importamos la conexión y TODOS los modelos desde el index de models
const { sequelize, Usuario, Autor, Genero, Manga } = require('./models'); 

const app = express();
app.use(cors());
app.use(express.json()); 

const authRoutes = require('./routes/auth.routes');
app.use('/api/auth', authRoutes);//añadido///

const mangaRoutes = require('./routes/manga.routes');
app.use('/api/mangas', mangaRoutes);

const carritoRoutes = require('./routes/carrito.routes');
app.use('/api/carrito', carritoRoutes); // <-- Añadido para las rutas del carrito

const pedidoRoutes = require('./routes/pedido.routes');
app.use('/api/pedidos', pedidoRoutes);

app.get('/', (req, res) => {
    res.json({ mensaje: '¡Bienvenido a la API de MangaRóga!' });
});

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexión a SQL Server establecida correctamente.');
        
        // Sincronizamos los modelos con la base de datos
        await sequelize.sync({ force: false });

       app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
    } catch (error) {
        console.error('❌ Error al conectar o sincronizar la base de datos:', error);
    }
}


startServer();