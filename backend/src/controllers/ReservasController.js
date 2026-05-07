const Reserva = require('../models/Reservas');
const Vuelo = require('../models/Vuelos');
const Usuario = require('../models/Usuarios');

exports.createReservation = async (req, res) => {
  try {
    const { ID_Vuelo, Asiento } = req.body;
    const ID_Usuario = req.user.id; // From auth middleware payload

    const flight = await Vuelo.findByPk(ID_Vuelo);
    if (!flight) return res.status(404).json({ message: 'Vuelo no encontrado' });

    const reservation = await Reserva.create({
      ID_Usuario,
      ID_Vuelo,
      Asiento,
      Precio: flight.Precio, // Use flight price
      Fecha_reserva: new Date(),
      Estado_reserva: 'Confirmada'
    });

    res.status(201).json({ message: 'Reserva creada exitosamente', reservation });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la reserva', error: error.message });
  }
};

exports.getUserReservations = async (req, res) => {
  try {
    const reservations = await Reserva.findAll({
      where: { ID_Usuario: req.user.id },
      include: [{ model: Vuelo }]
    });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las reservas', error: error.message });
  }
};

exports.cancelReservation = async (req, res) => {
  try {
    const reservation = await Reserva.findOne({
      where: { ID_Reserva: req.params.id, ID_Usuario: req.user.id }
    });
    if (!reservation) return res.status(404).json({ message: 'Reserva no encontrada' });

    reservation.Estado_reserva = 'Cancelada';
    await reservation.save();
    res.json({ message: 'Reserva cancelada exitosamente', reservation });
  } catch (error) {
    res.status(500).json({ message: 'Error al cancelar la reserva', error: error.message });
  }
};
