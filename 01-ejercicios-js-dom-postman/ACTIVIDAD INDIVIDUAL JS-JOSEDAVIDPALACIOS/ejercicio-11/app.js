const form = document.querySelector("#registroForm");
const nombreInput = document.querySelector("#nombreInput");
const correoInput = document.querySelector("#correoInput");
const edadInput = document.querySelector("#edadInput");

const errorNombre = document.querySelector("#errorNombre");
const errorCorreo = document.querySelector("#errorCorreo");
const errorEdad = document.querySelector("#errorEdad");
const mensajeExito = document.querySelector("#mensajeExito");

function limpiarMensajes() {
  errorNombre.textContent = "";
  errorCorreo.textContent = "";
  errorEdad.textContent = "";
  nombreInput.classList.remove("is-invalid");
  correoInput.classList.remove("is-invalid");
  edadInput.classList.remove("is-invalid");
  mensajeExito.classList.add("d-none");
  mensajeExito.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  limpiarMensajes();

  const nombre = nombreInput.value.trim();
  const correo = correoInput.value.trim();
  const edad = Number(edadInput.value);

  let esValido = true;

  if (nombre === "") {
    errorNombre.textContent = "El nombre no puede estar vacío.";
    nombreInput.classList.add("is-invalid");
    esValido = false;
  }

  if (correo === "") {
    errorCorreo.textContent = "El correo no puede estar vacío.";
    correoInput.classList.add("is-invalid");
    esValido = false;
  } else if (!correo.includes("@")) {
    errorCorreo.textContent = "Escribe un correo válido.";
    correoInput.classList.add("is-invalid");
    esValido = false;
  }

  if (edadInput.value.trim() === "") {
    errorEdad.textContent = "La edad no puede estar vacía.";
    edadInput.classList.add("is-invalid");
    esValido = false;
  } else if (Number.isNaN(edad) || edad < 18) {
    errorEdad.textContent = "Debes tener 18 años o más.";
    edadInput.classList.add("is-invalid");
    esValido = false;
  }

  if (esValido) {
    mensajeExito.textContent = "Registro completado correctamente";
    mensajeExito.classList.remove("d-none");
    form.reset();
  }
});