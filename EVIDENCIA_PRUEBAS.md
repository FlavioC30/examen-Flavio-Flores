# Evidencia de Pruebas Automatizadas

A continuación, se detalla el reporte emitido por la ejecución de la suite de pruebas unitarias implementadas en Node.js de manera nativa (`node:test`), de acuerdo con los requerimientos exigidos en la *Actividad 5*.

**Comando de Ejecución**: `npm test` dentro de la carpeta `/backend`

## Resumen del Test Console Output

```bash
> gestion-tareas-backend@1.0.0 test
> node --test tests.js

✔ Actividad 5 - Prueba 1: Regla de negocio - Título vacío produce error de validación (12.895517ms)
✔ Actividad 5 - Prueba 2: Regla de negocio - Estado no permitido produce error (1.020173ms)
✔ Actividad 5 - Prueba 3: Regla de negocio - Datos completos y correctos pasan la validación (1.154839ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 670.142315
```

## Análisis de Casos Validado

1. **Rechazo estructurado:** Se comprueba que si durante la creación de una tarea se manda el atributo `titulo` vacío (`""`) o se evade el parámetro, la función pura intercepta devolviendo `valido: false` y expidiendo un mensaje de error obligatorio. 
2. **Normalización por Lista Blanca:** Cualquier petición que intente mandar un registro con estado fuera del concepto estándar ("pendiente", "completada"), como por ejemplo `en_progreso`, es bloqueado en su entrada salvaguardando la constancia e integridad de los datos de base de datos.
3. **Flujos ideales:** Las creaciones correctas logran fluir sin bloqueos permitiendo continuidad del Controlador del sistema. 

**Resultado general**: Todas las pruebas se han superado correctamente sin fallos (0 failures).
