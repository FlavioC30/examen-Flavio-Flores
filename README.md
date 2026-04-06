# Examen - Software II

**Aplicación Web: Gestión de Tareas (CRUD)**

## Descripción
Desarrollar una aplicación web fullstack básica para gestionar tareas personales.
La aplicación debe permitir crear, listar, editar y eliminar tareas.

## Requerimientos Funcionales
1. Listar todas las tareas almacenadas en la base de datos.
2. Crear una nueva tarea con título, descripción y estado (pendiente/completada).
3. Editar una tarea existente (modificar título, descripción o estado).
4. Eliminar una tarea.
5. El frontend debe consumir la API REST del backend mediante fetch/AJAX.

## Stack Tecnológico
- **Backend:** Node.js + Express
- **Base de datos:** SQLite (archivo local)
- **Frontend:** HTML + CSS + JavaScript (vanilla)

## Instrucciones de Instalación y Ejecución
1. Descargar el proyecto y descomprimirla.
2. Abrir una terminal en la carpeta `backend/`.
3. Ejecutar el comando `npm install` para instalar las dependencias necesarias.
4. Iniciar el servidor con el comando `node server.js` o `npm start`.
5. El servidor estará disponible en: http://localhost:3000
6. Abrir el archivo `frontend/index.html` directamente en un navegador o mediante Live Server.

## Consideraciones Técnicas
- El puerto por defecto del servidor es el 3000.
- La base de datos se genera automáticamente al iniciar el servidor por primera vez en la carpeta `DataBase/`.

## API REST
- `GET    /api/tareas`         → Listar todas las tareas
- `POST   /api/tareas`         → Crear nueva tarea
- `PUT    /api/tareas/:id`     → Actualizar tarea
- `DELETE /api/tareas/:id`     → Eliminar tarea

## Análisis Arquitectónico
El proyecto implementa una arquitectura **Cliente-Servidor (Modular)**:
- **Capa de Presentación (Frontend):** Desarrollada con HTML, CSS, y JavaScript Vanilla. Maneja la interacción del usuario de forma asíncrona consumiendo servicios REST (Fetch API) operando conceptualmente como una Single Page Application (SPA) para mejorar la Experiencia de Usuario sin recarga.
- **Capa Lógica y Control (Backend):** Servidor HTTP construido sobre Node.js y Express. Ejerce funciones de orquestador (API RESTful genérica) controlando las peticiones entrantes, aplicando validaciones de negocio en módulos puramente abstractos e independientes, y unificando el esquema estructurado en objetos JSON.
- **Capa de Persistencia de Datos:** Utilización del motor relacional **SQLite** de forma local. Mantiene de manera nativa la eficiencia e inmediatez para el guardado y manipulación de datos sin necesidad de configurar servicios de base de datos grandes.
