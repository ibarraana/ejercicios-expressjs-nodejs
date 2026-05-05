# Información / Enunciado de este ejercicio

#### Conceptos

2.  **Enrutamiento (Routing):**
    *   **General:** Determinar qué código o lógica debe ejecutarse en función de la URL y el método HTTP de la petición. Es como el "despachador" de tráfico.


#### Explicacion resolucion

2.  **Enrutamiento (Routing):**
    *   **Express.js:** Es una de sus características principales y más potentes.
        *   `app.METHOD(PATH, HANDLER)`:
            *   `app.get('/users', (req, res) => { /* ... */ });`
            *   `app.post('/products', (req, res) => { /* ... */ });`
        *   Parámetros de ruta: `app.get('/users/:userId', (req, res) => { const userId = req.params.userId; });`
        *   Queries de ruta: `req.query` para acceder a parámetros como `?name=John`
        *   **Express Router (`express.Router()`):** Para modularizar las rutas en archivos separados, haciendo el código más organizado.
            ```javascript
            // routes/userRoutes.js
            const router = express.Router();
            router.get('/', getAllUsers);
            router.post('/', createUser);
            module.exports = router;

            // app.js
            const userRoutes = require('./routes/userRoutes');
            app.use('/api/users', userRoutes); // Monta el router en una ruta base
            ```