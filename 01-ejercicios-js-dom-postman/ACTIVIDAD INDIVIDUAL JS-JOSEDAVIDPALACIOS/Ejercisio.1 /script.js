const inputNombre = document.querySelector("#input-nombre");
const btnSaludar = document.querySelector("#btn-saludar");
const mensajeSaludo = document.querySelector("#mensaje-saludo");
btnSaludar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();

  if (nombre === "") {
    mensajeSaludo.textContent = "Por favor, escribe tu nombre primero.";
  } else {
    mensajeSaludo.textContent = `¡Hola, ${nombre}! Bienvenid@.`;
    inputNombre.value = "";
  }
});
