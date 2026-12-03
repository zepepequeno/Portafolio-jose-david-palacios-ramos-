const passwordInput = document.querySelector("#passwordInput");
const ayudaPassword = document.querySelector("#ayudaPassword");

function evaluarPassword() {
  const longitud = passwordInput.value.length;

  ayudaPassword.classList.remove(
    "text-secondary",
    "text-danger",
    "text-warning-emphasis",
    "text-success",
  );

  if (longitud === 0) {
    ayudaPassword.textContent =
      "Ingresa una contraseña para evaluar su longitud.";
    ayudaPassword.classList.add("text-secondary");
    return;
  }

  if (longitud < 6) {
    ayudaPassword.textContent = "Contraseña muy corta";
    ayudaPassword.classList.add("text-danger");
  } else if (longitud <= 9) {
    ayudaPassword.textContent = "Contraseña aceptable";
    ayudaPassword.classList.add("text-warning-emphasis");
  } else {
    ayudaPassword.textContent = "Contraseña fuerte";
    ayudaPassword.classList.add("text-success");
  }
}

passwordInput.addEventListener("input", evaluarPassword);
