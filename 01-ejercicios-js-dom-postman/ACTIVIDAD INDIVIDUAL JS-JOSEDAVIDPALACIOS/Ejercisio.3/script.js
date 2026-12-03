const campoTexto = document.querySelector("#campo-texto");
const vistaPrevia = document.querySelector("#vista-previa");

campoTexto.addEventListener("input", () => {
  vistaPrevia.textContent = campoTexto.value;
});
