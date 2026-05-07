const { DataTypes } = require('sequelize');
const sequelize = require('../config/Config');

const Vuelo = sequelize.define('Vuelos', {
  ID_Vuelo: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  Codigo: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: true
  },
  Origen: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  Destino: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  Hora_salida: {
    type: DataTypes.DATE,
    allowNull: false
  },
  Hora_llegada: {
    type: DataTypes.DATE,
    allowNull: false
  },
  Capacidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  Estado: {
    type: DataTypes.ENUM('Programado', 'Retrasado', 'Cancelado', 'Completado'),
    defaultValue: 'Programado',
    allowNull: false
  },
  Precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
}, {
  tableName: 'Vuelos',
  timestamps: false
});

module.exports = Vuelo;
