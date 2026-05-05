# Información / Enunciado de este ejercicio

11. **Logging y Monitoreo:**
    *   **General:** Registrar eventos importantes, errores, y métricas de rendimiento para depuración, auditoría y análisis del comportamiento del sistema.

#### Explicacion resolucion

11. **Logging y Monitoreo:**
    *   **Node.js/Express.js:**
        *   **Logging:**
            *   `console.log()` (simple, para desarrollo).
            *   `morgan`: Middleware popular para logging de peticiones HTTP en formato Apache.
            *   Librerías más robustas como `winston` o `pino` para logging estructurado, con niveles y diferentes transportes (consola, archivo, servicios externos).
        *   **Monitoreo:** Herramientas como PM2 (para gestionar procesos Node.js, incluye monitoreo básico), o integración con servicios de APM (Application Performance Monitoring) como New Relic, Datadog, Sentry (más enfocado en errores).

Esta lista cubre los componentes esenciales. La estructura de carpetas de un proyecto Express también es importante para la organización, aunque Express es muy flexible y no impone una estructura rígida (comúnmente se ven carpetas como `routes`, `controllers`, `services`, `models`, `middlewares`, `config`, `public`).