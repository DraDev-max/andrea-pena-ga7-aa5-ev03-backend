import express from 'express';
import routeUsuario from './app/routes/routes.usuario.js';
import routeAuth from './app/routes/routes.auth.js';
import routeCatalogo from './app/routes/routes.catalogo.js';
import pool from './app/config/db.js';
import { initializeDatabaseSchema } from './app/config/db.bootstrap.js';
import { seedCatalogData } from './app/config/db.seed.js';


const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Server running successfully' });
});

// Registrar rutas de autenticación PRIMERO
app.use('/api', routeAuth);

// Luego las rutas del CRUD
app.use('/api', routeUsuario);
app.use('/api', routeCatalogo);

async function start() {
  try {
    await initializeDatabaseSchema(pool);
    await seedCatalogData(pool);

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Database bootstrap failed:', error);
    process.exit(1);
  }
}

start();
