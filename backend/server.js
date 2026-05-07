const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./src/config/Config');

// Manejador de errores globales para evitar que el proceso se apague sin avisar
process.on('uncaughtException', (err) => {
  console.error('CRASH INTERNO DETECTADO (uncaughtException):', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('PROMESA RECHAZADA SIN MANEJAR:', reason);
});

// Import routes
const authRoutes = require('./src/routes/authRoutes');
const flightRoutes = require('./src/routes/flightRoutes');
const reservationRoutes = require('./src/routes/reservationRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Logger para depurar rutas - Movido arriba para captar todo
app.use((req, res, next) => {
  console.log(`--- [LOG] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/auth', authRoutes);
app.use('/vuelos', flightRoutes);
app.use('/reservas', reservationRoutes);

// Test route
app.get('/ping', (req, res) => res.json({ message: 'pong', status: 'ok' }));

// Manejador de error 404
app.use((req, res) => {
  console.log(`RUTA NO ENCONTRADA EN SERVER: ${req.method} ${req.url}`);
  res.status(404).json({ message: 'Ruta no encontrada en el servidor de SkyLink' });
});

// CAMBIAMOS EL PUERTO A 4000 PARA EVITAR CONFLICTOS
const PORT = 4000;

sequelize.sync({ force: false })
  .then(() => {
    console.log('Database synchronized');
    app.listen(PORT, () => {
      console.log(`Servidor SkyLink corriendo en: http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al sincronizar BD:', error);
  });
