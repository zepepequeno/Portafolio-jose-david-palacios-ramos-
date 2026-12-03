const inputNombre = document.querySelector("#inputNombre");
const inputProfesion = document.querySelector("#inputProfesion");
const inputFoto = document.querySelector("#inputFoto");

const tarjetaNombre = document.querySelector("#tarjetaNombre");
const tarjetaProfesion = document.querySelector("#tarjetaProfesion");
const tarjetaFoto = document.querySelector("#tarjetaFoto");

const FOTO_POR_DEFECTO = "https://placehold.co/150x150?text=Foto";

inputNombre.addEventListener("input", () => {
  const valor = inputNombre.value.trim();
  tarjetaNombre.textContent = valor !== "" ? valor : "Tu nombre";
});

inputProfesion.addEventListener("input", () => {
  const valor = inputProfesion.value.trim();
  tarjetaProfesion.textContent = valor !== "" ? valor : "Tu profesión";
});

inputFoto.addEventListener("input", () => {
  const url = inputFoto.value.trim();
  tarjetaFoto.src = url !== "" ? url : FOTO_POR_DEFECTO;
});

tarjetaFoto.addEventListener("error", () => {
  tarjetaFoto.src = FOTO_POR_DEFECTO;
});