const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/ReservasController');
const { authenticateToken, authorizeClient } = require('../middleware/authMiddleware');

router.post('/', authenticateToken, authorizeClient, reservationController.createReservation);
router.get('/', authenticateToken, authorizeClient, reservationController.getUserReservations);
router.put('/:id/cancel', authenticateToken, authorizeClient, reservationController.cancelReservation);

module.exports = router;
