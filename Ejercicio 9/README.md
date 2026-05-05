# Información / Enunciado de este ejercicio

9.  **Configuración:**
    *   **General:** Gestionar variables y parámetros que pueden cambiar entre diferentes entornos (desarrollo, pruebas, producción), como credenciales de bases de datos, claves de API, puertos, etc.


#### Explicacion resolucion

9.  **Configuración:**
    *   **Node.js/Express.js:**
        *   **Variables de Entorno:** Es la práctica recomendada. Usar el módulo `dotenv` para cargar variables desde un archivo `.env` en desarrollo. En producción, estas variables se configuran directamente en el entorno del servidor.
        *   Archivos de configuración (`config.js`): Pueden leer variables de entorno y exportar un objeto de configuración.
        *   `app.get('env')` devuelve el entorno actual (por defecto 'development' si `NODE_ENV` no está seteado).