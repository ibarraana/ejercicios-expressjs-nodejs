const EmpleadoModel = require('../models/empleadoModel')

exports.obtenerLaListaDeEmpleados = () => {
    console.log("El servicio esat solicitando los datos al modelo")
    const losEmpleados = EmpleadoModel.traerTodosLosEmpleados()
    return losEmpleados
}

exports.crearUnEmpleadoNuevo = (datosQueMandoElCliente) => {
    console.log("El servicio esat creación del empleado")
    
    const resultadoDeGuardar = EmpleadoModel.guardarNuevoEmpleado(datosQueMandoElCliente)
    return resultadoDeGuardar
}
