# Información / Enunciado de este ejercicio

#### Conceptos

1.  **Manejo de Peticiones HTTP (Entrada/Salida Web):**
    *   **General:** Recibir peticiones HTTP (GET, POST, PUT, DELETE, etc.) del cliente, interpretar la URL, los encabezados (headers), el cuerpo (body) de la petición.
    *   **General:** Enviar respuestas HTTP al cliente, incluyendo códigos de estado (200 OK, 404 Not Found, 500 Internal Server Error, etc.), encabezados y el cuerpo de la respuesta (HTML, JSON, XML, etc.).

#### Explicacion resolucion

1.  **Manejo de Peticiones HTTP y Servidor Web:**
    *   **Node.js:** Proporciona el módulo `http` nativo para crear servidores HTTP.
    *   **Express.js:**
        *   `const express = require('express');`
        *   `const app = express();` (Crea una instancia de la aplicación Express)
        *   `app.listen(port, () => { ... });` (Inicia el servidor y escucha peticiones en un puerto)
        *   Los objetos `req` (petición) y `res` (respuesta) que Express proporciona a las funciones de enrutamiento y middleware son extensiones de los objetos `http.IncomingMessage` y `http.ServerResponse` de Node.js, con métodos y propiedades adicionales muy útiles.