const empleadoService = require('../services/empleadoService');

exports.getMensaje = (req, res) => {
    const nombre = req.query.nombre || 'Ana Ibarra';
    const mensaje = empleadoService.generarMensajeCompleto(nombre);
    res.status(200).json({ mensaje });
};

exports.crearEmpleado = (req, res) => {
    try {
        const nuevoEmpleado = empleadoService.procesarNuevoEmpleado(req.body);
        res.status(201).json({
            mensaje: "Empleado creado con lógica de servicio",
            data: nuevoEmpleado
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
