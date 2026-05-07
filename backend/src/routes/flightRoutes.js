const express = require('express');
const router = express.Router();
const flightController = require('../controllers/VuelosController');
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');

router.get('/', flightController.getFlights);
router.get('/:id', flightController.getFlightById);

// Admin only routes
router.post('/', authenticateToken, authorizeAdmin, flightController.createFlight);
router.put('/:id', authenticateToken, authorizeAdmin, flightController.updateFlight);
router.delete('/:id', authenticateToken, authorizeAdmin, flightController.deleteFlight);

module.exports = router;
