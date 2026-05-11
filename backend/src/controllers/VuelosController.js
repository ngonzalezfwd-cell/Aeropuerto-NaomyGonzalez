const Vuelo = require('../models/Vuelos');

exports.getFlights = async (req, res) => {
  try {
    const flights = await Vuelo.findAll();
    res.json(flights);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los vuelos', error: error.message });
  }
};

exports.getFlightById = async (req, res) => {
  try {
    const flight = await Vuelo.findByPk(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Vuelo no encontrado' });
    res.json(flight);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener el vuelo', error: error.message });
  }
};

exports.createFlight = async (req, res) => {
  try {
    const { Hora_salida, Hora_llegada, Capacidad, Precio } = req.body;

    if (new Date(Hora_llegada) <= new Date(Hora_salida)) {
      return res.status(400).json({ message: 'La hora de llegada debe ser posterior a la de salida' });
    }

    if (Capacidad <= 0 || Precio <= 0) {
      return res.status(400).json({ message: 'Capacidad y Precio deben ser valores positivos' });
    }

    const flight = await Vuelo.create(req.body);
    res.status(201).json({ message: 'Vuelo creado exitosamente', flight });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el vuelo', error: error.message });
  }
};

exports.updateFlight = async (req, res) => {
  try {
    const { Hora_salida, Hora_llegada, Capacidad, Precio } = req.body;
    const flight = await Vuelo.findByPk(req.params.id);
    
    if (!flight) return res.status(404).json({ message: 'Vuelo no encontrado' });

    if (Hora_salida && Hora_llegada && new Date(Hora_llegada) <= new Date(Hora_salida)) {
      return res.status(400).json({ message: 'La hora de llegada debe ser posterior a la de salida' });
    }

    if ((Capacidad !== undefined && Capacidad <= 0) || (Precio !== undefined && Precio <= 0)) {
      return res.status(400).json({ message: 'Capacidad y Precio deben ser valores positivos' });
    }
    
    await flight.update(req.body);
    res.json({ message: 'Vuelo actualizado exitosamente', flight });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar el vuelo', error: error.message });
  }
};

exports.deleteFlight = async (req, res) => {
  try {
    const flight = await Vuelo.findByPk(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Vuelo no encontrado' });
    
    await flight.destroy();
    res.json({ message: 'Vuelo eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el vuelo', error: error.message });
  }
};
