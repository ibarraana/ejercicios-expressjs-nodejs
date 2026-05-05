# Información / Enunciado de este ejercicio

7.  **Manejo de Errores:**
    *   **General:** Capturar errores que ocurren durante el procesamiento de una petición y responder adecuadamente al cliente (ej., con un código de error y un mensaje útil) y/o registrarlos para depuración.

#### Explicacion resolucion

7.  **Manejo de Errores:**
    *   **Express.js:**
        *   Si un error ocurre en código síncrono dentro de un handler de ruta o middleware, Express lo captura por defecto si no hay un `try...catch`.
        *   Para errores en código asíncrono (promesas, async/await), debes asegurarte de capturarlos (con `.catch()` o `try...catch` en `async` functions) y pasar el error a `next(error)`.
        *   **Middleware de manejo de errores centralizado:**
            ```javascript
            app.use((err, req, res, next) => {
                console.error(err.stack);
                res.status(err.status || 500).send(err.message || 'Something broke!');
            });
            ```
            Este debe ser el último `app.use()` que definas.