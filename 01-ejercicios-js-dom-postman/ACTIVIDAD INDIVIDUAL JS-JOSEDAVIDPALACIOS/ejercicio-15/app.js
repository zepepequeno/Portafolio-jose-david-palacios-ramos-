const tareaInput = document.querySelector("#tareaInput");
const prioridadSelect = document.querySelector("#prioridadSelect");
const btnAgregarTarea = document.querySelector("#btnAgregarTarea");
const mensajeError = document.querySelector("#mensajeError");
const mensajeHover = document.querySelector("#mensajeHover");
const contadorPendientes = document.querySelector("#contadorPendientes");
const listaTareas = document.querySelector("#listaTareas");
const botonesFiltro = document.querySelectorAll("[data-filtro]");

let tareas = [];
let filtroActual = "todas";

const coloresPrioridad = {
  baja: "text-bg-secondary",
  media: "text-bg-warning",
  alta: "text-bg-danger"
};

function actualizarContador() {
  const pendientes = tareas.filter((tarea) => !tarea.completada).length;
  contadorPendientes.textContent = pendientes;
}

function obtenerTareasFiltradas() {
  if (filtroActual === "pendientes") {
    return tareas.filter((tarea) => !tarea.completada);
  }
  if (filtroActual === "completadas") {
    return tareas.filter((tarea) => tarea.completada);
  }
  return tareas;
}

function renderizarTareas() {
  listaTareas.innerHTML = "";
  const visibles = obtenerTareasFiltradas();

  visibles.forEach((tarea) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item item-tarea d-flex justify-content-between align-items-center flex-wrap gap-2 py-3";
    li.title = `Prioridad ${tarea.prioridad} — Estado: ${tarea.completada ? "Completada" : "Pendiente"}`;

    li.addEventListener("mouseenter", () => {
      mensajeHover.textContent = `Tarea: "${tarea.nombre}" | Prioridad: ${tarea.prioridad} | Estado: ${tarea.completada ? "Completada" : "Pendiente"}`;
    });

    li.addEventListener("mouseleave", () => {
      mensajeHover.textContent = "";
    });

    const infoDiv = document.createElement("div");
    infoDiv.className = "d-flex align-items-center gap-2 flex-wrap";

    const nombreSpan = document.createElement("span");
    nombreSpan.textContent = tarea.nombre;
    nombreSpan.className = tarea.completada ? "fw-medium tarea-completada" : "fw-medium";

    const badgePrioridad = document.createElement("span");
    badgePrioridad.className = `badge ${coloresPrioridad[tarea.prioridad]}`;
    badgePrioridad.textContent = tarea.prioridad;

    infoDiv.appendChild(nombreSpan);
    infoDiv.appendChild(badgePrioridad);

    const accionesDiv = document.createElement("div");
    accionesDiv.className = "d-flex gap-2";

    const btnCompletar = document.createElement("button");
    btnCompletar.type = "button";
    btnCompletar.className = tarea.completada
      ? "btn btn-sm btn-outline-success"
      : "btn btn-sm btn-success";
    btnCompletar.textContent = tarea.completada ? "Completada" : "Completar";

    btnCompletar.addEventListener("click", () => {
      tarea.completada = !tarea.completada;
      actualizarContador();
      renderizarTareas();
    });

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "btn btn-sm btn-outline-danger";
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", () => {
      tareas = tareas.filter((item) => item.id !== tarea.id);
      actualizarContador();
      renderizarTareas();
    });

    accionesDiv.appendChild(btnCompletar);
    accionesDiv.appendChild(btnEliminar);

    li.appendChild(infoDiv);
    li.appendChild(accionesDiv);
    listaTareas.appendChild(li);
  });
}

function agregarTarea() {
  const nombre = tareaInput.value.trim();
  const prioridad = prioridadSelect.value;

  mensajeError.textContent = "";

  if (nombre === "") {
    mensajeError.textContent = "Escribe una tarea antes de agregar.";
    tareaInput.focus();
    return;
  }

  tareas.push({
    id: Date.now(),
    nombre,
    prioridad,
    completada: false
  });

  tareaInput.value = "";
  tareaInput.focus();

  actualizarContador();
  renderizarTareas();
}

botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("active"));
    boton.classList.add("active");
    filtroActual = boton.dataset.filtro;
    renderizarTareas();
  });
});

btnAgregarTarea.addEventListener("click", agregarTarea);

tareaInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    agregarTarea();
  }
});

actualizarContador();
renderizarTareas();