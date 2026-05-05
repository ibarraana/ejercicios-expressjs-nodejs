# Información / Enunciado de este ejercicio

8.  **Validación de Datos:**
    *   **General:** Asegurar que los datos recibidos del cliente (o de otras fuentes) sean correctos, completos y tengan el formato esperado antes de procesarlos o almacenarlos.

#### Explicacion resolucion

9.  **Validación de Datos:**
    *   **Express.js:** Se puede hacer manualmente, pero es mejor usar librerías.
        *   **Librerías Populares:** `joi`, `express-validator`, `yup`.
        *   A menudo se implementa como un middleware antes del controlador de la ruta. Si la validación falla, el middleware de validación envía una respuesta de error (ej: 400 Bad Request) y no llama a `next()`.