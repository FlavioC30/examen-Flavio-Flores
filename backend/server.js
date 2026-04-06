const express = require('express');
const cors    = require('cors');
const path    = require('path');
const Database = require('better-sqlite3');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Base de datos SQLite
const db = new Database(path.join(__dirname, '..', 'DataBase', 'tareas.db'));

// Crear tabla si no existe
db.exec(`
  CREATE TABLE IF NOT EXISTS tareas (
    id          INTEGER  PRIMARY KEY AUTOINCREMENT,
    titulo      TEXT     NOT NULL,
    descripcion TEXT,
    estado      TEXT     DEFAULT 'pendiente',
    creado_en   DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// ─── RUTAS API ───────────────────────────────────────────────

// GET /api/tareas → Listar todas
app.get('/api/tareas', (req, res) => {
  const tareas = db.prepare('SELECT * FROM tareas ORDER BY creado_en DESC').all();
  res.json(tareas);
});

// POST /api/tareas → Crear nueva tarea
app.post('/api/tareas', (req, res) => {
  const { titulo, descripcion, estado } = req.body;
  if (!titulo) return res.status(400).json({ error: 'El título es obligatorio' });
  const stmt   = db.prepare('INSERT INTO tareas (titulo, descripcion, estado) VALUES (?, ?, ?)');
  const result = stmt.run(titulo, descripcion || '', estado || 'pendiente');
  const nueva  = db.prepare('SELECT * FROM tareas WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(nueva);
});

// PUT /api/tareas/:id → Actualizar tarea
app.put('/api/tareas/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, descripcion, estado } = req.body;
  const tarea = db.prepare('SELECT * FROM tareas WHERE id = ?').get(id);
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  db.prepare('UPDATE tareas SET titulo=?, descripcion=?, estado=? WHERE id=?')
    .run(titulo ?? tarea.titulo, descripcion ?? tarea.descripcion, estado ?? tarea.estado, id);
  const actualizada = db.prepare('SELECT * FROM tareas WHERE id = ?').get(id);
  res.json(actualizada);
});

// DELETE /api/tareas/:id → Eliminar tarea
app.delete('/api/tareas/:id', (req, res) => {
  const { id } = req.params;
  const tarea = db.prepare('SELECT * FROM tareas WHERE id = ?').get(id);
  if (!tarea) return res.status(404).json({ error: 'Tarea no encontrada' });
  db.prepare('DELETE FROM tareas WHERE id = ?').run(id);
  res.json({ mensaje: 'Tarea eliminada correctamente' });
});

// ─── INICIAR SERVIDOR ────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
