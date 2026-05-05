// Este ejercicio es similar al 1ero, solo que debo poner un routeo unicamente
// Ya tengo empleados asi que utilizo eso directamente ese

const express = require('express')
const app = express()
const PUERTO = 3000

const rutaEmpleado = require('./ruteo/empleado')

app.use(express.json())

app.use('/empleado', rutaEmpleado)

app.listen(PUERTO, () => {
    let mensajeDeInicio = "El servidor funciona y esta escuchando en el puerto " + PUERTO
    console.log(mensajeDeInicio)
    console.log("Para probar el saludo poner: http://localhost:3000/empleado/mensaje?nombre=Ana")
})
