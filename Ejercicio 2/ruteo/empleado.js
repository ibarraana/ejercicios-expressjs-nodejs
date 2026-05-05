const express = require('express')
const router = express.Router()

// Este es el GET para saludar a la gente que entra a la web
router.get('/mensaje', (req, res) => {

    const elNombreQueVienePorLaUrl = req.query.nombre || 'Invitado'
    
    console.log("Se ejecuto el saludo para el usuario: " + elNombreQueVienePorLaUrl)
    
    res.status(200).json({ 
        mensaje: "Bienvenida/o " + elNombreQueVienePorLaUrl + " a mi proyecto Ana Ibarra" 
    })
})

// Este es el POST para cuando queremos cargar un empleado nuevo al sistema
router.post('/', (req, res) => { 

    const todaLaInformacionDelEmpleado = req.body
    
    console.log("Se recibieron datos nuevos por POST")
    
    res.status(201).json({ 
        mensaje: "Datos del empleado recibidos: " + JSON.stringify(todaLaInformacionDelEmpleado) 
    })
})

// Este es el PUT que sirve para cambiar los datos segun el numero de legajo
router.put('/:legajo', (req, res) => {

    const elNumeroDeLegajoABuscar = req.params.legajo
    
    console.log("Se esta intentando actualizar al empleado numero: " + elNumeroDeLegajoABuscar)
    
    res.send("Empleado con legajo " + elNumeroDeLegajoABuscar + " actualizado correctamente.")
})

// Este es el DELETE para sacar a un empleado del sistema
router.delete('/:legajo', (req, res) => {
    const elLegajoQueVamosABorrar = req.params.legajo
    
    console.log("Borrando empleado con legajo: " + elLegajoQueVamosABorrar)
    
    res.send("Empleado con legajo " + elLegajoQueVamosABorrar + " eliminado correctamente.")
})


module.exports = router
