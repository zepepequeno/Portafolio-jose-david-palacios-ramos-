const imagenPrincipal = document.querySelector("#imagenPrincipal");
const tituloImagen = document.querySelector("#tituloImagen");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach((miniatura) => {
  miniatura.addEventListener("click", () => {
    miniaturas.forEach((item) => item.classList.remove("activa"));
    miniatura.classList.add("activa");

    imagenPrincipal.src = miniatura.src;
    imagenPrincipal.alt = miniatura.alt;
    tituloImagen.textContent = miniatura.dataset.titulo;
  });
});