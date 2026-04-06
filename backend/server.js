const express = require('express');
const cors    = require('cors');
const path    = require('path');
const Database = require('better-sqlite3');

const app = express();
const PUERTO_SERVIDOR = 3000;

// --- CONFIGURACIÓN DE MIDDLEWARES ---
app.use(cors());
app.use(express.json());

// --- INICIALIZACIÓN DE LA BASE DE DATOS LOCAL (SQLite) ---
// Ya se está utilizando SQLite como fue solicitado mediante "better-sqlite3"
const rutaBaseDatos = path.join(__dirname, '..', 'DataBase', 'tareas.db');
const conexionDB = new Database(rutaBaseDatos);

crearTablaTareasSiNoExiste();

function crearTablaTareasSiNoExiste() {
  conexionDB.exec(`
    CREATE TABLE IF NOT EXISTS tareas (
      id          INTEGER  PRIMARY KEY AUTOINCREMENT,
      titulo      TEXT     NOT NULL,
      descripcion TEXT,
      estado      TEXT     DEFAULT 'pendiente',
      creado_en   DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// --- LÓGICA DE CONTROLADORES DE TAREAS (Refactorización) ---
const { validarDatosTarea } = require('./utils');

function obtenerTodasLasTareas(req, res) {
  try {
    const consulta = conexionDB.prepare('SELECT * FROM tareas ORDER BY creado_en DESC');
    const listadoTareas = consulta.all();
    res.json(listadoTareas);
  } catch (error) {
    res.status(500).json({ error: 'Error interno obteniendo tareas' });
  }
}

function crearNuevaTarea(req, res) {
  try {
    const { titulo, descripcion = '', estado = 'pendiente' } = req.body;
    
    // Validando a través de la función de regla de negocio testeada
    const validacion = validarDatosTarea(titulo, estado);
    if (!validacion.valido) {
      return res.status(400).json({ error: validacion.error });
    }
    
    const consultaInsertar = conexionDB.prepare('INSERT INTO tareas (titulo, descripcion, estado) VALUES (?, ?, ?)');
    const resultadoExito = consultaInsertar.run(titulo, descripcion, estado);
    
    const tareaRecienCreada = obtenerTareaPorIdInterno(resultadoExito.lastInsertRowid);
    res.status(201).json(tareaRecienCreada);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tarea en la BD' });
  }
}

function actualizarTarea(req, res) {
  try {
    const idBuscado = req.params.id;
    const { titulo, descripcion, estado } = req.body;
    
    const tareaExistente = obtenerTareaPorIdInterno(idBuscado);
    if (!tareaExistente) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    
    const tituloFinal = titulo ?? tareaExistente.titulo;
    const descFinal = descripcion ?? tareaExistente.descripcion;
    const estadoFinal = estado ?? tareaExistente.estado;
    
    conexionDB.prepare('UPDATE tareas SET titulo=?, descripcion=?, estado=? WHERE id=?')
              .run(tituloFinal, descFinal, estadoFinal, idBuscado);
              
    const tareaActualizada = obtenerTareaPorIdInterno(idBuscado);
    res.json(tareaActualizada);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tarea' });
  }
}

function eliminarTareaLogica(req, res) {
  try {
    const idABorrar = req.params.id;
    const tareaExistente = obtenerTareaPorIdInterno(idABorrar);
    
    if (!tareaExistente) {
      return res.status(404).json({ error: 'Tarea no encontrada en la BD' });
    }
    
    conexionDB.prepare('DELETE FROM tareas WHERE id = ?').run(idABorrar);
    res.json({ mensaje: 'Tarea eliminada de SQLite correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error interno en el servidor' });
  }
}

// --- FUNCIÓN UTILITARIA ---
function obtenerTareaPorIdInterno(idDb) {
  return conexionDB.prepare('SELECT * FROM tareas WHERE id = ?').get(idDb);
}

// --- DEFINICIÓN DE RUTAS API ---
app.get('/api/tareas', obtenerTodasLasTareas);
app.post('/api/tareas', crearNuevaTarea);
app.put('/api/tareas/:id', actualizarTarea);
app.delete('/api/tareas/:id', eliminarTareaLogica);

// --- INICIO DEL SERVIDOR HTTP ---
app.listen(PUERTO_SERVIDOR, () => {
  console.log(`[Servidor] Atendiendo la API en http://localhost:${PUERTO_SERVIDOR}`);
  console.log(`[SQLite] Conectada correctamente a la base de datos local en la carpeta DataBase/`);
});
