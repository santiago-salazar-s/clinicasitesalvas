const apiURL = 'http://localhost:3333/pacientes';
const tabla = document.getElementById('tabla-pacientes');
const modal = document.getElementById('modal');
const tituloModal = document.getElementById('modal-titulo');

let modo = 'crear';
let pacienteEditando = null;

async function cargarPaciente() {
  tabla.innerHTML = '';
  const res = await fetch(apiURL);
  const pacientes = await res.json();

  pacientes.forEach(pacientes => {
    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${pacientes.idpaciente}</td>
      <td>${pacientes.documentos}</td>
      <td>${pacientes.nombres}</td>
      <td>${pacientes.telefono}</td>
      <td>${pacientes.correo}</td>
      <td>${pacientes.direccion}</td>
      <td>
        <button class="btn-editar" onclick="abrirModalEditar(${pacientes.idpaciente})">✏️</button>
        <button class="btn-eliminar" onclick="eliminarPacientes(${pacientes.idpaciente})">🗑️</button>
      </td>
    `;
    tabla.appendChild(fila);
  });
}

function abrirModalCrear() {
  modo = 'crear';
  pacienteEditando = null;
  tituloModal.textContent = 'Crear Pacientes';
  limpiarFormulario();
  modal.style.display = 'flex';
}

async function abrirModalEditar(id) {
  modo = 'editar';
  const res = await fetch(`${apiURL}/${id}`);
  const paciente = await res.json();
  pacienteEditando = id;

  tituloModal.textContent = 'Editar Pacientes';
  document.getElementById('documentos').value = paciente.documentos;
  document.getElementById('nombres').value = paciente.nombres;
  document.getElementById('telefono').value = paciente.telefono;
  document.getElementById('correo').value = paciente.correo;
  document.getElementById('direccion').value = paciente.direccion;

  modal.style.display = 'flex';
}

function cerrarModal() {
  modal.style.display = 'none';
}

function limpiarFormulario() {
  document.getElementById('documentos').value = '';
  document.getElementById('nombres').value = '';    
  document.getElementById('telefono').value = '';
  document.getElementById('correo').value = '';
  document.getElementById('direccion').value = '';
}

async function guardarPacientes() {
  const documentos = document.getElementById('documentos').value;
  const nombres = document.getElementById('nombres').value;    
  const telefono = document.getElementById('telefono').value;
  const correo = document.getElementById('correo').value;
  const direccion = document.getElementById('direccion').value;

  const datos = {
    t1: documentos,
    t2: nombres,
    t3: telefono,
    t4: correo,
    t5: direccion
  };

  if (modo === 'crear') {
    await fetch(apiURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
  } else if (modo === 'editar') {
    await fetch(`${apiURL}/${pacienteEditando}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    });
  }

  cerrarModal();
  cargarPaciente();
}

async function eliminarPacientes(id) {
  const confirmar = confirm('¿Estás seguro de que deseas eliminar este paciente?');
  if (!confirmar) return;

  await fetch(`${apiURL}/${id}`, {
    method: 'DELETE'
  });

  cargarPaciente();
}

// Inicializa
cargarPaciente();
