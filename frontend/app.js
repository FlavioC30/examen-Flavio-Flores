const API_URL = 'http://localhost:3000/api/tareas';

// --- REFERENCIAS AL DOM ---
const form        = document.getElementById('form-tarea');
const inputId     = document.getElementById('tarea-id');
const inputTitulo = document.getElementById('titulo');
const inputDesc   = document.getElementById('descripcion');
const selectEstado= document.getElementById('estado');
const btnSubmit   = document.getElementById('btn-submit');
const btnCancelar = document.getElementById('btn-cancelar');
const formTitle   = document.getElementById('form-title');
const listaTareas = document.getElementById('lista-tareas');

let listaTareasGlobal = []; // Estado local para evitar llamadas innecesarias a la API

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', cargarTareas);
form.addEventListener('submit', manejarSubmitFormulario);
btnCancelar.addEventListener('click', resetForm);

// --- LÓGICA DE API REST ---
async function fetchTareasAPI() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Error al conectar con la API');
  return await response.json();
}

async function enviarCargaABackend(datosTarea, idTarea) {
  const urlParams = idTarea ? `/${idTarea}` : '';
  const metodoHttp = idTarea ? 'PUT' : 'POST';

  await fetch(`${API_URL}${urlParams}`, {
    method:  metodoHttp,
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(datosTarea)
  });
}

async function elminarTareaAPI(idABorrar) {
  await fetch(`${API_URL}/${idABorrar}`, { method: 'DELETE' });
}

// --- FUNCIÓN PRINCIPAL DE CONTROL CARGA ---
async function cargarTareas() {
  try {
    listaTareasGlobal = await fetchTareasAPI();
    renderTareas(listaTareasGlobal);
  } catch (error) {
    listaTareas.innerHTML = '<p class="vacio">Error al conectar con el servidor.</p>';
  }
}

// --- RENDERIZADO Y DOM ---
function renderTareas(arregloTareas) {
  if (arregloTareas.length === 0) {
    listaTareas.innerHTML = '<p class="vacio">No hay tareas aún.</p>';
    return;
  }
  
  // Refactorización: separar la construcción del HTML en otra función más pequeña
  const htmlRenderizado = arregloTareas.map(tareaActual => crearHTMLDeTarea(tareaActual)).join('');
  listaTareas.innerHTML = htmlRenderizado;
}

function crearHTMLDeTarea(tareaGenerica) {
  return `
    <div class="tarea-card ${tareaGenerica.estado}" data-id="${tareaGenerica.id}">
      <div class="tarea-info">
        <div class="titulo">${sanitizarTexto(tareaGenerica.titulo)}</div>
        ${tareaGenerica.descripcion ? `<div class="desc">${sanitizarTexto(tareaGenerica.descripcion)}</div>` : ''}
        <span class="badge ${tareaGenerica.estado}">${tareaGenerica.estado}</span>
      </div>
      <div class="tarea-acciones">
        <button class="btn-editar"   onclick="iniciarEdicion(${tareaGenerica.id})">✏️ Editar</button>
        <button class="btn-eliminar" onclick="confirmarYEliminarTarea(${tareaGenerica.id})">🗑️ Eliminar</button>
      </div>
    </div>
  `;
}

async function manejarSubmitFormulario(eventoClick) {
  eventoClick.preventDefault();
  
  const nuevaTarea = {
    titulo:      inputTitulo.value.trim(),
    descripcion: inputDesc.value.trim(),
    estado:      selectEstado.value
  };
  
  if (!nuevaTarea.titulo) {
    alert('El título es obligatorio.');
    return;
  }

  const identificadorId = inputId.value;
  await enviarCargaABackend(nuevaTarea, identificadorId);
  
  resetForm();
  cargarTareas();
}

// --- ACCIONES DE USUARIO EN TAREAS ---
function iniciarEdicion(idBuscado) {
  // Refactorización: usar lista global en caché en lugar de hacer un GET masivo
  const tareaSeleccionada = listaTareasGlobal.find(tareaItem => tareaItem.id === idBuscado);
  if (!tareaSeleccionada) return;

  llenarCamposFormulario(tareaSeleccionada);
}

function llenarCamposFormulario(tareaData) {
  inputId.value          = tareaData.id;
  inputTitulo.value      = tareaData.titulo;
  inputDesc.value        = tareaData.descripcion || '';
  selectEstado.value     = tareaData.estado;
  
  formTitle.textContent  = 'Editar Tarea';
  btnSubmit.textContent  = 'Actualizar';
  btnCancelar.style.display = 'inline-block';
  inputTitulo.focus();
}

function resetForm() {
  form.reset();
  inputId.value          = '';
  formTitle.textContent  = 'Nueva Tarea';
  btnSubmit.textContent  = 'Guardar';
  btnCancelar.style.display = 'none';
}

async function confirmarYEliminarTarea(idParaBorrar) {
  const confirmacionUsuario = confirm('¿Confirmas que deseas eliminar esta tarea?');
  if (!confirmacionUsuario) return;
  
  await elminarTareaAPI(idParaBorrar);
  cargarTareas();
}

// --- FUNCIONES UTILITARIAS ---
function sanitizarTexto(textoSucio) {
  return textoSucio.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
