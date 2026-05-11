const Usuario = require('../models/Usuarios');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.Register = async (req, res) => {
  console.log('DATOS RECIBIDOS EN REGISTRO:', req.body);
  try {
    const { Nombre, Correo, Contraseña, Rol } = req.body;

    // Validaciones de los campos
    if (!Nombre || !Correo || !Contraseña) {
      return res.status(400).json({ message: 'Los campos no pueden estar vacíos' });
    }
    
    if (/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/.test(Nombre)) {
      return res.status(400).json({ message: 'El nombre solo puede contener letras y espacios' });
    }

    if (!Correo.includes('@') || !Correo.includes('.')){
      return res.status(400).json({ message: 'El correo debe ser válido' });
    }

    const existeCorreo = await Usuario.findOne({ where: { Correo } });
    if (existeCorreo) {
      return res.status(400).json({ message: 'El correo ya está registrado' });
    }

    // Encriptar contraseña
    const contraseñaEncriptada = await bcrypt.hash(Contraseña, 10);
    
    const user = await Usuario.create({
      Nombre,
      Correo,
      Contraseña: contraseñaEncriptada,
      Rol: Rol || 'Cliente'
    });
    
    res.status(201).json({ 
      message: 'Usuario registrado exitosamente', 
      user: { id: user.ID_Usuario, Nombre: user.Nombre, Rol: user.Rol } 
    });
  } catch (error) {
    console.error('ERROR EN REGISTRO:', error);
    res.status(500).json({ message: 'Error al registrar usuario', error: error.message });
  }
};

exports.Login = async (req, res) => {
  try {
    const { Correo, Contraseña } = req.body;

    if (!Correo || !Contraseña) {
      return res.status(400).json({ message: 'Por favor, complete todos los campos' });
    }

    const user = await Usuario.findOne({ where: { Correo } });
    
    if (!user) {
      return res.status(404).json({ message: 'El correo no está registrado' });
    }
    
    const isMatch = await bcrypt.compare(Contraseña, user.Contraseña);
    if (!isMatch) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }
    
    const token = jwt.sign(
      { id: user.ID_Usuario, Rol: user.Rol },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );
    
    res.json({
      message: 'Inicio de sesión exitoso',
      token,
      user: { id: user.ID_Usuario, Nombre: user.Nombre, Rol: user.Rol }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error: error.message });
  }
};
