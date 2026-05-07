const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Usamos minúsculas para mayor compatibilidad
router.post('/register', authController.Register);
router.post('/login', authController.Login);

module.exports = router;
