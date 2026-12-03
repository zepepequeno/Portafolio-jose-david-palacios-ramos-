const presupuesto = document.querySelector('#presupuesto');
const formulario = document.querySelector('#agregar-gasto');
const gastoListado = document.querySelector('#gastos ul');

let presupuestoUsuario;

eventListeners();
function eventListeners() {
    document.addEventListener('DOMContentLoaded', preguntarPresupuesto);
    formulario.addEventListener('submit', agregarGasto);
}

function preguntarPresupuesto() {
    const presupuestoUsuarioPrompt = prompt('¿Cuál es tu presupuesto?');

    if (presupuestoUsuarioPrompt === '' || presupuestoUsuarioPrompt === null || isNaN(presupuestoUsuarioPrompt) || presupuestoUsuarioPrompt <= 0) {
        window.location.reload();
    }

    presupuestoUsuario = Number(presupuestoUsuarioPrompt);
    presupuesto.textContent = presupuestoUsuario;
}           