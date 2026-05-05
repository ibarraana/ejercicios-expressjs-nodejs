const express = require('express');
const router = express.Router();
const empleadoController = require('../controllers/empleadoController');

// Conecto la ruta con el controlador
router.get('/mensaje', empleadoController.getMensaje);
router.post('/', empleadoController.crearEmpleado);

module.exports = router;
