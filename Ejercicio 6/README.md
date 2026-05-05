# Información / Enunciado de este ejercicio

6.  **Autenticación y Autorización:**
    *   **General:**
        *   **Autenticación:** Verificar la identidad de un usuario (¿quién eres?).
        *   **Autorización:** Determinar qué acciones puede realizar un usuario autenticado (¿qué tienes permitido hacer?).

#### Explicacion resolucion

6.  **Autenticación y Autorización:**
    *   **Express.js:** Se implementa comúnmente usando middleware.
        *   **Estrategias:** JWT (JSON Web Tokens) es muy popular para APIs. También se usan sesiones (con librerías como `express-session`).
        *   **Librerías:** `passport.js` es una librería de autenticación extremadamente flexible y popular que se integra muy bien con Express mediante estrategias (ej: `passport-jwt`, `passport-local`, `passport-oauth2`).
        *   El middleware de autenticación verifica el token/sesión y, si es válido, a menudo añade la información del usuario al objeto `req` (ej: `req.user`).
        *   La autorización se implementa luego, a menudo en otro middleware o dentro del controlador, verificando roles o permisos del `req.user`.