exports.procesarNuevoEmpleado = (datos) => {

    if (!datos.nombre) throw new Error("Error");
    
    return {
        ...datos,
        fechaRegistro: new Date(),
        status: "Activo"
    };
};

exports.generarMensajeCompleto = (nombre) => {
    return "Hola " + nombre + ", bienvenidos a mi proyecto Ana Ibarra";
}
