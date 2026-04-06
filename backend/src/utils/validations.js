function validarDatosTarea(titulo, estado) {
  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return { valido: false, error: 'El título es obligatorio y no puede estar vacío.' };
  }
  
  const estadosPermitidos = ['pendiente', 'completada'];
  if (estado && !estadosPermitidos.includes(estado.toLowerCase())) {
    return { valido: false, error: 'El estado ingresado no es válido. Solo se permite pendiente o completada.' };
  }
  
  return { valido: true };
}

module.exports = { validarDatosTarea };
