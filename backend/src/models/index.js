'use strict';

const Usuario = require('./Usuarios');
const Vuelo = require('./Vuelos');
const Reserva = require('./Reservas');

// Definir relaciones aquí de forma centralizada si es necesario
// Aunque ya están definidas en los archivos individuales, 
// este archivo sirve para exportarlos todos juntos.

module.exports = {
  Usuario,
  Vuelo,
  Reserva
};
