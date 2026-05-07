const { DataTypes } = require('sequelize');
const sequelize = require('../config/Config');
const Usuario = require('./Usuarios');
const Vuelo = require('./Vuelos');

const Reserva = sequelize.define('Reservas', {
  ID_Reserva: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  ID_Usuario: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Usuarios',
      key: 'ID_Usuario'
    }
  },
  ID_Vuelo: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Vuelos',
      key: 'ID_Vuelo'
    }
  },
  Fecha_reserva: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  Asiento: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  Precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  Estado_reserva: {
    type: DataTypes.ENUM('Confirmada', 'Cancelada'),
    defaultValue: 'Confirmada'
  }
}, {
  tableName: 'Reservas',
  timestamps: false
});

// Relationships
Reserva.belongsTo(Usuario, { foreignKey: 'ID_Usuario' });
Reserva.belongsTo(Vuelo, { foreignKey: 'ID_Vuelo' });

module.exports = Reserva;
