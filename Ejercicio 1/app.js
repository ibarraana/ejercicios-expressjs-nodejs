const express = require('express');
const app = express();
const PUERTO = 3000;

app.use(express.json());

// Mensaje en la consola apenas se ejecuta el proyecto
app.listen(PUERTO, function() {
    console.log("Hola este es el proyecto de Ana Ibarra");
    console.log("El puerto de ejecución es el número: " + PUERTO);
    console.log("Para poder ver el proyecto en el navegador: http://localhost:" + PUERTO + "/");
});

// Aqui hago el Get para mostrar mensaje
app.get('/mensaje', (req, res) => {

    const elNavegadorDelUsuario = req.headers['user-agent'];
    
    console.log("Se hizo una petición desde el navegador: " + elNavegadorDelUsuario);
    console.log("La url que se uso es http://localhost:3000/mensaje");
    
    res.status(200).json({ 
        mensaje: 'Hola bienvenidos a mi proyecto Ana Ibarra', 
        navegador: elNavegadorDelUsuario 
    });
});

// Aqui hago el post para mostrar datos de empleados
app.post('/empleado', (req, res) => {
    console.log("Se entro a la url http://localhost:3000/empleado con el metodo POST");

    const losDatosDelEmpleado = req.body

    if (losDatosDelEmpleado.nombre == null || losDatosDelEmpleado.nombre == "") {
        console.log("Hubo un error porque falto el nombre")

        return res.status(400).json({ 
            error: "Error del lado del cliente, faltan datos de ingresar, por favor ponga el nombre" 
        })
    }

    res.status(201).json({ 
        mensaje: "Los datos del empleado fueron recibidos correctamente",
        datos: losDatosDelEmpleado
    });
});

// Aui hago el put para actualizar datos de empleados por legajo
app.put('/empleado/:legajo', (req, res) => {

    const legajoNumero = req.params.legajo
    
    let mensajeDeExito = "El empleado con el número de legajo " + legajoNumero + " se actualizo correctamente."
    
    console.log(mensajeDeExito)
    res.send(mensajeDeExito)
});

// Aqui hago el Delete para eliminar un empleado por legajo
app.delete('/empleado/:legajo', (req, res) => {
    const legajoParaBorrar = req.params.legajo
    
    let mensajeDeBorrado = "El empleado con el número de legajo " + legajoParaBorrar + " fue eliminado correctamente."
    
    console.log(mensajeDeBorrado);
    res.send(mensajeDeBorrado);
});



