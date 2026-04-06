const express = require('express');
const router = express.Router();

const {
  obtenerTodasLasTareas,
  crearNuevaTarea,
  actualizarTarea,
  eliminarTareaLogica
} = require('../controllers/tareasController');

// Definición de Endpoints para Tareas
router.get('/', obtenerTodasLasTareas);
router.post('/', crearNuevaTarea);
router.put('/:id', actualizarTarea);
router.delete('/:id', eliminarTareaLogica);

module.exports = router;
