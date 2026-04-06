const API = 'http://localhost:3000/api/tareas';

// Referencias DOM 
const form        = document.getElementById('form-tarea');
const inputId     = document.getElementById('tarea-id');
const inputTitulo = document.getElementById('titulo');
const inputDesc   = document.getElementById('descripcion');
const selectEstado= document.getElementById('estado');
const btnSubmit   = document.getElementById('btn-submit');
const btnCancelar = document.getElementById('btn-cancelar');
const formTitle   = document.getElementById('form-title');
const listaTareas = document.getElementById('lista-tareas');

// Listar tareas 
async function cargarTareas() {
  try {
    const res    = await fetch(API);
    const tareas = await res.json();
    renderTareas(tareas);
  } catch (err) {
    listaTareas.innerHTML = '<p class="vacio">Error al conectar con el servidor.</p>';
  }
}

function renderTareas(tareas) {
  if (tareas.length === 0) {
    listaTareas.innerHTML = '<p class="vacio">No hay tareas aún.</p>';
    return;
  }
  listaTareas.innerHTML = tareas.map(t => `
    <div class="tarea-card ${t.estado}" data-id="${t.id}">
      <div class="tarea-info">
        <div class="titulo">${escapeHtml(t.titulo)}</div>
        ${t.descripcion ? `<div class="desc">${escapeHtml(t.descripcion)}</div>` : ''}
        <span class="badge ${t.estado}">${t.estado}</span>
      </div>
      <div class="tarea-acciones">
        <button class="btn-editar"   onclick="iniciarEdicion(${t.id})">✏️ Editar</button>
        <button class="btn-eliminar" onclick="eliminarTarea(${t.id})">🗑️ Eliminar</button>
      </div>
    </div>
  `).join('');
}

// Crear / Actualizar 
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = {
    titulo:      inputTitulo.value.trim(),
    descripcion: inputDesc.value.trim(),
    estado:      selectEstado.value
  };
  if (!datos.titulo) return alert('El título es obligatorio.');

  const id     = inputId.value;
  const url    = id ? `${API}/${id}` : API;
  const metodo = id ? 'PUT' : 'POST';

  await fetch(url, {
    method:  metodo,
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(datos)
  });

  resetForm();
  cargarTareas();
});

// Editar 
async function iniciarEdicion(id) {
  const res   = await fetch(`${API}`);
  const tareas= await res.json();
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return;

  inputId.value          = tarea.id;
  inputTitulo.value      = tarea.titulo;
  inputDesc.value        = tarea.descripcion || '';
  selectEstado.value     = tarea.estado;
  formTitle.textContent  = 'Editar Tarea';
  btnSubmit.textContent  = 'Actualizar';
  btnCancelar.style.display = 'inline-block';
  inputTitulo.focus();
}

btnCancelar.addEventListener('click', resetForm);

function resetForm() {
  form.reset();
  inputId.value          = '';
  formTitle.textContent  = 'Nueva Tarea';
  btnSubmit.textContent  = 'Guardar';
  btnCancelar.style.display = 'none';
}

// Eliminar 
async function eliminarTarea(id) {
  if (!confirm('¿Eliminar esta tarea?')) return;
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  cargarTareas();
}

// Utilidad 
function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Iniciar 
cargarTareas();
