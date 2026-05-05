# Información / Enunciado de este ejercicio

5.  **Acceso y Manipulación de Datos (Modelos/Capa de Datos):**
    *   **General:** Interacción con la(s) fuente(s) de datos (bases de datos, archivos, APIs externas). Esto incluye crear, leer, actualizar y eliminar datos (CRUD).
    *   **General:** A menudo implica la definición de "modelos" que representan la estructura de los datos.

#### Explicacion resolucion

5.  **Acceso y Manipulación de Datos (Modelos/Capa de Datos):**
    *   **Express.js:** No impone una forma específica de interactuar con bases de datos. Esto depende de la base de datos que elijas y de las librerías que uses.
        *   **ORMs/ODMs:**
            *   **Sequelize (SQL):** Para bases de datos como PostgreSQL, MySQL, SQLite, MSSQL. Define modelos y proporciona métodos para interactuar con la BD.
            *   **Mongoose (MongoDB):** Para MongoDB. Define esquemas y modelos, ofreciendo una capa de abstracción sobre el driver nativo de MongoDB.
            *   **Prisma, TypeORM:** Otras alternativas populares.
        *   **Drivers Nativos:** Puedes usar los drivers directos (ej: `pg` para PostgreSQL, `mongodb` para MongoDB) si prefieres más control, aunque es más verboso.
        *   Los modelos (definidos con el ORM/ODM) encapsulan la lógica de interacción con la base de datos.
