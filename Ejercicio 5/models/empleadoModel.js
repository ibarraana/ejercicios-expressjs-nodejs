let listaDeEmpleadosEnLaBaseDeDatos = [
    { legajo: 1, nombre: "Ana Ibarra", puesto: "Programadora y profesora" }
]

class EmpleadoModel {

    static traerTodosLosEmpleados() {
        console.log("El modelo esta buscando la lista completa de empleados")
        return listaDeEmpleadosEnLaBaseDeDatos
    }

    static buscarPorNumeroDeLegajo(elLegajoABuscar) {
        console.log("Buscando en la lista al empleado con legajo: " + elLegajoABuscar)
        const empleadoEncontrado = listaDeEmpleadosEnLaBaseDeDatos.find(e => e.legajo == elLegajoABuscar)
        return empleadoEncontrado
    }

    static guardarNuevoEmpleado(losDatosDelNuevoEmpleado) {
        console.log("El modelo va a guardar un nuevo registro")

        const elNuevoLegajo = listaDeEmpleadosEnLaBaseDeDatos.length + 1
        const empleadoParaInsertar = { legajo: elNuevoLegajo, ...losDatosDelNuevoEmpleado }
        
        listaDeEmpleadosEnLaBaseDeDatos.push(empleadoParaInsertar)
        return empleadoParaInsertar
    }
}

module.exports = EmpleadoModel
