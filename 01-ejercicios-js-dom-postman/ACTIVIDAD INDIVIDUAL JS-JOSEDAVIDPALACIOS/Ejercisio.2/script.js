let cuenta = 0;

const displayContador = document.querySelector("#contador");
const btnSumar = document.querySelector("#btn-sumar");
const btnReiniciar = document.querySelector("#btn-reiniciar");

btnSumar.addEventListener("click", () => {
  cuenta++;
  displayContador.textContent = cuenta;

  if (cuenta >= 10) {
    displayContador.style.color = "green";
  }
});

btnReiniciar.addEventListener("click", () => {
  cuenta = 0;
  displayContador.textContent = cuenta;
  displayContador.style.color = "";
});
