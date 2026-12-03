const luzRoja = document.querySelector("#luzRoja");
const luzAmarilla = document.querySelector("#luzAmarilla");
const luzVerde = document.querySelector("#luzVerde");

const btnRojo = document.querySelector("#btnRojo");
const btnAmarillo = document.querySelector("#btnAmarillo");
const btnVerde = document.querySelector("#btnVerde");

const mensajeEstado = document.querySelector("#mensajeEstado");

const luces = [luzRoja, luzAmarilla, luzVerde];

function apagarLuces() {
  luces.forEach((luz) => luz.classList.remove("activa"));
}

function cambiarEstado(luzActiva, mensaje, claseColorTexto) {
  apagarLuces();
  luzActiva.classList.add("activa");
  mensajeEstado.textContent = mensaje;
  mensajeEstado.className = `fw-semibold fs-5 mb-4 ${claseColorTexto}`;
}

btnRojo.addEventListener("click", () => {
  cambiarEstado(luzRoja, "Detente", "text-danger");
});

btnAmarillo.addEventListener("click", () => {
  cambiarEstado(luzAmarilla, "Precaución", "text-warning-emphasis");
});

btnVerde.addEventListener("click", () => {
  cambiarEstado(luzVerde, "Puedes avanzar", "text-success");
});