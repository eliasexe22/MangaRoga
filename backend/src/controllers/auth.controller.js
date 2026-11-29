const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

// 1. REGISTRO DE USUARIO
const registrar = async (req, res) => {
    try {
        const { Nombre, Email, Password, Telefono } = req.body;

        // Verificar si el correo ya existe
        const existeUsuario = await Usuario.findOne({ where: { Email } });
        if (existeUsuario) {
            return res.status(400).json({ mensaje: 'El correo ya está registrado.' });
        }

        // Encriptar la contraseña
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(Password, salt);

        // Crear el usuario en la base de datos
        const nuevoUsuario = await Usuario.create({
            Nombre,
            Email,
            PasswordHash: passwordHash,
            Telefono
        });

        res.status(201).json({ mensaje: 'Usuario creado exitosamente', usuarioID: nuevoUsuario.UsuarioID });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor al registrar usuario.' });
    }
};

// 2. LOGIN DE USUARIO
const login = async (req, res) => {
    try {
        const { Email, Password } = req.body;

        // Buscar al usuario por email
        const usuario = await Usuario.findOne({ where: { Email } });
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado.' });
        }

        // Verificar la contraseña
        const passwordValido = await bcrypt.compare(Password, usuario.PasswordHash);
        if (!passwordValido) {
            return res.status(401).json({ mensaje: 'Contraseña incorrecta.' });
        }

        // Generar el Token JWT (válido por 24 horas)
        const token = jwt.sign(
            { UsuarioID: usuario.UsuarioID, Rol: usuario.Rol }, 
            process.env.JWT_SECRET, 
            { expiresIn: '24h' }
        );

        // Debe quedar así:
res.json({ 
    mensaje: 'Login exitoso', 
    token, 
    usuario: { 
        UsuarioID: usuario.UsuarioID, // <-- Agregamos el ID
        Nombre: usuario.Nombre, 
        Email: usuario.Email 
    } 
});
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor al iniciar sesión.' });
    }
};

module.exports = { registrar, login };