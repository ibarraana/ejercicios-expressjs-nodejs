const express = require('express')
const app = express()
const PUERTO = 3000

const lasRutasDeLosEmpleados = require('./ruteo/empleado')

app.use(express.json())

app.use('/empleado', lasRutasDeLosEmpleados)

app.get('/', (req, res) => {
    res.send('Servidor de Ana Ibarra - Capa de Datos')
})

app.listen(PUERTO, () => {
    console.log("Se puede ver en el navegador los datos en http://localhost:" + PUERTO + "/empleado")
})
