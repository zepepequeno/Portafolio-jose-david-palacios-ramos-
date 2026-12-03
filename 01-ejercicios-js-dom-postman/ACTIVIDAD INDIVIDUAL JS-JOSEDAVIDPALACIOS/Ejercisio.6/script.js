const inputPeso = document.querySelector("#input-peso");
const inputEstatura = document.querySelector("#input-estatura");
const btnCalcular = document.querySelector("#btn-calcular");
const resultadoImc = document.querySelector("#resultado-imc");

btnCalcular.addEventListener("click", () => {
  const peso = Number(inputPeso.value);
  const estatura = Number(inputEstatura.value);

  if (
    peso <= 0 ||
    estatura <= 0 ||
    Number.isNaN(peso) ||
    Number.isNaN(estatura)
  ) {
    resultadoImc.textContent =
      "Ingresa un peso y una estatura válidos mayores a 0.";
    return;
  }

  const imc = peso / (estatura * estatura);
  resultadoImc.textContent = `Tu IMC es: ${imc.toFixed(2)}`;
});
