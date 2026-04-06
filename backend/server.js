const express = require('express');
const cors    = require('cors');

// Importamos nuestro enrutador de tareas (Arquitectura en Capas)
const tareasRoutes = require('./src/routes/tareasRoutes');

const app = express();
const PUERTO_SERVIDOR = 3000;

// --- CONFIGURACIÓN DE MIDDLEWARES ---
app.use(cors());
app.use(express.json());

// --- DEFINICIÓN DE RUTAS API ---
// Delegamos las peticiones `/api/tareas` a la capa de rutas
app.use('/api/tareas', tareasRoutes);

// --- INICIO DEL SERVIDOR HTTP ---
app.listen(PUERTO_SERVIDOR, () => {
  console.log(`[Servidor] Atendiendo la API en http://localhost:${PUERTO_SERVIDOR}`);
  console.log(`[Arquitectura] Las capas han sido inicializadas correctamente`);
});
