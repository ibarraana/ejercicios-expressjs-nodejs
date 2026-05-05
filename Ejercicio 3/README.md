# Información / Enunciado de este ejercicio

3.  **Middleware:**
    *   **General:** Funciones que se ejecutan secuencialmente durante el ciclo de vida de una petición-respuesta. Pueden modificar la petición, la respuesta, ejecutar código, terminar el ciclo o pasar el control a la siguiente función en la pila. Usos comunes: logging, autenticación, parseo de cuerpos de petición, manejo de errores.

#### Explicacion resolucion

3.  **Middleware:**
    *   **Express.js:** Fundamental para su funcionamiento. Los middleware son funciones con la firma `(req, res, next)`.
        *   **Middleware a nivel de aplicación:** `app.use((req, res, next) => { /* ... */ next(); });` (Se ejecuta para cada petición)
        *   **Middleware a nivel de router:** `router.use(...)`
        *   **Middleware específico para una ruta:** `app.get('/ruta', miMiddleware, miHandler);`
        *   **Middleware incorporados:**
            *   `express.json()`: Para parsear cuerpos de petición en formato JSON (convierte `req.body` en un objeto JavaScript).
            *   `express.urlencoded({ extended: true })`: Para parsear cuerpos de petición URL-encoded (formularios HTML tradicionales).
            *   `express.static('public')`: Para servir archivos estáticos (CSS, JS del cliente, imágenes).
        *   **Middleware de terceros:** Numerosos paquetes NPM (ej: `morgan` para logging, `cors` para habilitar Cross-Origin Resource Sharing, `helmet` para seguridad básica, `body-parser` aunque ahora sus funciones principales están en `express.json()` y `express.urlencoded()`).
        *   **Middleware de manejo de errores:** Un tipo especial de middleware con cuatro argumentos `(err, req, res, next)` que se define al final.

