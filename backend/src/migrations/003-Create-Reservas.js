'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Reservas', {
      ID_Reserva: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        ID_Vuelo: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'Vuelos', 
            key: 'ID_Vuelo',
          },
        },
        ID_Usuario: {
          type: Sequelize.INTEGER,
          allowNull: false,
          references: {
            model: 'Usuarios', 
            key: 'ID_Usuario',
          },
        },
        Asiento: {
          type: Sequelize.STRING(10),
          allowNull: false,
        },
        Precio: {
          type: Sequelize.DECIMAL(10, 2),
          allowNull: false,
        },
        Fecha_reserva: {
          type: Sequelize.DATE,
          allowNull: false,
          default: Date.now(),
        },
        Estado_reserva: {
          type: Sequelize.ENUM('Confirmada', 'Cancelada', 'Finalizada'),
          defaultValue: 'Confirmada',
          allowNull: false,
        }
      },
      {
        tableName: 'Reservas',
        timestamps: true,
      }
    );
  }
};
