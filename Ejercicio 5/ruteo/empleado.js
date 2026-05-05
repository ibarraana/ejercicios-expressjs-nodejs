const express = require('express')
const router = express.Router()
const elControladorDeEmpleados = require('../controllers/empleadoController')

router.get('/', elControladorDeEmpleados.listarTodosLosEmpleados)

router.post('/', elControladorDeEmpleados.insertarEmpleado)

module.exports = router
