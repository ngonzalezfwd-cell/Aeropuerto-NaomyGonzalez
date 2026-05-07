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
    const flight = await Vuelo.create(req.body);
    res.status(201).json({ message: 'Vuelo creado exitosamente', flight });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el vuelo', error: error.message });
  }
};

exports.updateFlight = async (req, res) => {
  try {
    const flight = await Vuelo.findByPk(req.params.id);
    if (!flight) return res.status(404).json({ message: 'Vuelo no encontrado' });
    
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
