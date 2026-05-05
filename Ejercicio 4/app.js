const express = require('express');
const app = express();
const rutasEmpleados = require('./ruteo/empleado');

app.use(express.json());

app.use('/empleado', rutasEmpleados);

app.listen(3000, () => {
    console.log("Servidor funciona y se ejecuta en http://localhost:3000");
});
