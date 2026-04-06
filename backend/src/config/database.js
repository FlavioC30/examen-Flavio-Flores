const Database = require('better-sqlite3');
const path = require('path');

// Se asume que la ejecución de Node sigue corriendo en /backend/server.js
// o en /backend/src/server.js, ajustamos la ruta al nivel anterior:
const rutaBaseDatos = path.join(__dirname, '..', '..', '..', 'database', 'tareas.db');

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

module.exports = conexionDB;
