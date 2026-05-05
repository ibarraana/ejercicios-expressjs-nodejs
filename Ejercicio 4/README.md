# Información / Enunciado de este ejercicio

4.  **Lógica de Negocio (Controladores/Servicios):**
    *   **General:** El "corazón" de la aplicación. Contiene las reglas, cálculos y procesos que definen cómo la aplicación responde a las peticiones y manipula los datos para cumplir los objetivos del sistema.
  
#### Explicacion resolucion

4.  **Lógica de Negocio (Controladores/Servicios):**
    *   **Express.js (Convención):**
        *   **Controladores (Handlers de Ruta):** Las funciones que se pasan como segundo argumento a `app.get()`, `app.post()`, etc. (ej: `(req, res) => { /* lógica aquí */ }`).
        *   **Servicios (Opcional, pero buena práctica):** Para lógica más compleja, es común separar esta lógica en módulos/funciones aparte (a menudo llamados "servicios") que los controladores invocan. Esto mejora la organización y la testeabilidad.
            ```javascript
            // controllers/userController.js
            const userService = require('../services/userService');
            exports.createUser = async (req, res) => {
                try {
                    const newUser = await userService.create(req.body);
                    res.status(201).json(newUser);
                } catch (error) {
                    res.status(400).json({ message: error.message });
                }
            };