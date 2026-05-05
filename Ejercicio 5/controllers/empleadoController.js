const empleadoService = require('../services/empleadoService');

exports.listar = (req, res) => {
    const lista = empleadoService.obtenerTodos();
    res.status(200).json(lista);
};

exports.crear = (req, res) => {
    const nuevo = empleadoService.guardarEmpleado(req.body);
    res.status(201).json(nuevo);
};
