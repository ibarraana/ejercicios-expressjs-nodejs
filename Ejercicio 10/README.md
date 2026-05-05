# Información / Enunciado de este ejercicio

10. **Seguridad (General):**
    *   **General:** Proteger contra vulnerabilidades comunes (XSS, CSRF, inyección SQL, etc.), manejo seguro de sesiones, encriptación de datos sensibles.

#### Explicacion resolucion

10. **Seguridad (Específico de Express):**
    *   **Librerías:**
        *   `helmet`: Ayuda a proteger tu aplicación de algunas vulnerabilidades web conocidas configurando apropiadamente cabeceras HTTP.
        *   `csurf` (o `csurf-lusca`): Protección contra CSRF (Cross-Site Request Forgery), más relevante si usas sesiones y formularios tradicionales.
        *   `express-rate-limit`: Para limitar la tasa de peticiones y prevenir ataques de fuerza bruta.
    *   **Prácticas:** Validar todas las entradas, usar consultas parametrizadas o ORMs para prevenir inyección SQL, escapar salidas para prevenir XSS (aunque si sirves JSON a un frontend SPA, el frontend es el principal responsable de escapar).