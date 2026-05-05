const loggerGlobal = (req, res, next) => {
    const laFechaDeHoy = new Date().toLocaleString()
    const elMetodoUsado = req.method
    const laUrlVisitada = req.url
    
    console.log("'" + laFechaDeHoy + "' Se hizo una peticion de tipo " +
         elMetodoUsado + " a la ruta " + laUrlVisitada)
    
    next()
}

const validarLegajo = (req, res, next) => {
    const elNumeroDeLegajoDelEmpleado = req.params.legajo
    
    if (isNaN(elNumeroDeLegajoDelEmpleado)) {
        console.log("El legajo ingresado no es un valor nmuerico")
        return res.status(400).json({ error: "El legajo debe ser un número válido, por favor verifique" })
    }
    
    console.log("El legajo es correcto")
    next()
}

const manejadorErrores = (err, req, res, next) => {
    console.log("Error en el")
    console.error(err.stack)
    
    res.status(500).json({ error: 'Algo salió mal en el servidor, intente mas tarde' })
}

module.exports = { loggerGlobal, validarLegajo, manejadorErrores }
