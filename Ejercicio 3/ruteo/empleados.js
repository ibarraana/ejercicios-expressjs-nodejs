const express = require('express')
const router = express.Router()

const losMiddlewaresDeLog = require('../middlewares/script-loggers')
const validarLegajo = losMiddlewaresDeLog.validarLegajo

router.get('/mensaje', (req, res) => {
    res.status(200).json({ mensaje: 'Proyecto de Ana Ibarra, aqui aplico Middlewares' })
})

router.post('/', (req, res) => { 
    const todaLaDataDelCuerpo = req.body
    console.log("Se recibio un nuevo empleado por el metodo POST")
    res.status(201).json({ mensaje: "Empleado recibido", datos: todaLaDataDelCuerpo })
})

router.put('/:legajo', validarLegajo, (req, res) => {
    const elLegajoAModificar = req.params.legajo
    console.log("Actualizando al empleado numero " + elLegajoAModificar)
    res.send("Empleado " + elLegajoAModificar + " actualizado.")
})

router.delete('/:legajo', validarLegajo, (req, res) => {
    const elLegajoABorrar = req.params.legajo
    console.log("Borrando al empleado numero " + elLegajoABorrar)
    res.send("Empleado " + elLegajoABorrar + " eliminado.")
})

module.exports = router
