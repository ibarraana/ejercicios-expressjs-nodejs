const express = require('express')
const app = express()

const losMiddlewaresDeLog = require('./middlewares/script-loggers')
const loggerGlobal = losMiddlewaresDeLog.loggerGlobal
const manejadorErrores = losMiddlewaresDeLog.manejadorErrores

const rutasEmpleados = require('./ruteo/empleados')

app.use(express.json()) 
app.use(express.urlencoded({ extended: true })) 
app.use(express.static('public')) 

app.use(loggerGlobal)

app.use('/empleado', rutasEmpleados)

app.use(manejadorErrores)

app.listen(3000, () => {
    console.log("El servidor con Middlewares esta andando en la url http://localhost:3000")
    console.log("Proyecto de Ana Ibarra listo para probar")
})
