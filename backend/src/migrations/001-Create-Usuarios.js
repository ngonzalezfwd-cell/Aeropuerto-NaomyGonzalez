'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Usuarios', {
      ID_Usuario: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        Nombre: {
          type: Sequelize.STRING(20),
          allowNull: false,
          unique: true
        },
        Correo: {
          type: Sequelize.STRING(100),
          allowNull: false,
          unique: true,
          validate: {
            isEmail: true
          }
        },
        Contraseña: {
          type: Sequelize.STRING(50),
          allowNull: false
        },
        Rol: {
          type: Sequelize.ENUM('Admin', 'Cliente'),
          defaultValue: 'Cliente',
          allowNull: false
        }
    },
    { tableName: 'Usuarios', timestamps: true }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Usuarios');
  }
};
