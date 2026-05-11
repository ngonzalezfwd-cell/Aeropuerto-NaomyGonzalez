'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Vuelos', {
     ID_Vuelo: {
         type: Sequelize.INTEGER,
         primaryKey: true,
         autoIncrement: true
       },
       Codigo: {
         type: Sequelize.STRING(10),
         allowNull: false,
         unique: true
       },
       Origen: {
         type: Sequelize.STRING(50),
         allowNull: false
       },
       Destino: {
         type: Sequelize.STRING(50),
         allowNull: false
       },
       Hora_salida: {
         type: Sequelize.DATE,
         allowNull: false
       },
       Hora_llegada: {
         type: Sequelize.DATE,
         allowNull: false
       },
       Capacidad: {
         type: Sequelize.INTEGER,
         allowNull: false
       },
       Estado: {
         type: Sequelize.ENUM('Programado', 'Retrasado', 'Cancelado', 'Completado'),
         defaultValue: 'Programado',
         allowNull: false
       },
       Precio: {
         type: Sequelize.DECIMAL(10, 2),
         allowNull: false
       },
       createdAt: {
         allowNull: false,
         type: Sequelize.DATE,
         defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
       },
       updatedAt: {
         allowNull: false,
         type: Sequelize.DATE,
         defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
       }
     }, { tableName: 'Vuelos', timestamps: true });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Vuelos');
  }
};
