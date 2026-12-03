const selectorColor = document.querySelector("#selectorColor");
const tarjeta = document.querySelector("#tarjeta");

const clasesColor = [
  "fondo-azul",
  "fondo-verde",
  "fondo-amarillo",
  "fondo-rosa",
];

selectorColor.addEventListener("change", () => {
  tarjeta.classList.remove(...clasesColor);

  if (selectorColor.value) {
    tarjeta.classList.add(`fondo-${selectorColor.value}`);
  }
});
