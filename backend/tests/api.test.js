const test = require('node:test');
const assert = require('node:assert');
const { validarDatosTarea } = require('../src/utils/validations');

test('Actividad 5 - Prueba 1: Regla de negocio - Título vacío produce error de validación', (t) => {
  const resultado = validarDatosTarea('', 'pendiente');
  assert.strictEqual(resultado.valido, false);
  assert.strictEqual(resultado.error, 'El título es obligatorio y no puede estar vacío.');
});

test('Actividad 5 - Prueba 2: Regla de negocio - Estado no permitido produce error', (t) => {
  const resultado = validarDatosTarea('Aprender Node', 'en_progreso');
  assert.strictEqual(resultado.valido, false);
  assert.strictEqual(resultado.error, 'El estado ingresado no es válido. Solo se permite pendiente o completada.');
});

test('Actividad 5 - Prueba 3: Regla de negocio - Datos completos y correctos pasan la validación', (t) => {
  const resultado = validarDatosTarea('Estudiar para el examen final', 'pendiente');
  assert.strictEqual(resultado.valido, true);
  // Cuando es válido no debe tener atributo de error
  assert.strictEqual(resultado.error, undefined); 
});
