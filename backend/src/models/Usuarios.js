const { DataTypes } = require('sequelize');
const sequelize = require('../config/Config');

const Usuario = sequelize.define('Usuarios', {
  ID_Usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Nombre: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true
  },
  Correo: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  Contraseña: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  Rol: {
    type: DataTypes.ENUM('Admin', 'Cliente'),
    defaultValue: 'Cliente',
    allowNull: false
  }
}, {
  tableName: 'Usuarios',
  timestamps: false
});

module.exports = Usuario;
