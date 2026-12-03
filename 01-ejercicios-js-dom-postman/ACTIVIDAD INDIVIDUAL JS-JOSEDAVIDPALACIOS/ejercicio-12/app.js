const numeroInput = document.querySelector("#numeroInput");
const btnGenerar = document.querySelector("#btnGenerar");
const mensajeError = document.querySelector("#mensajeError");
const contenedorResultados = document.querySelector("#contenedorResultados");

function generarTabla() {
  const textoValor = numeroInput.value.trim();
  const numero = Number(textoValor);

  mensajeError.textContent = "";

  if (textoValor === "" || Number.isNaN(numero)) {
    contenedorResultados.innerHTML = "";
    mensajeError.textContent = "Escribe un número válido antes de generar.";
    numeroInput.focus();
    return;
  }

  contenedorResultados.innerHTML = "";

  const tabla = document.createElement("table");
  tabla.className = "table table-striped table-bordered text-center align-middle mb-0";

  const thead = document.createElement("thead");
  thead.className = "table-dark";
  thead.innerHTML = `
    <tr>
      <th>Operación</th>
      <th>Resultado</th>
    </tr>
  `;

  const tbody = document.createElement("tbody");

  for (let i = 1; i <= 10; i++) {
    const fila = document.createElement("tr");

    const celdaOperacion = document.createElement("td");
    celdaOperacion.textContent = `${numero} × ${i}`;

    const celdaResultado = document.createElement("td");
    celdaResultado.className = "fw-semibold";
    celdaResultado.textContent = `${numero * i}`;

    fila.appendChild(celdaOperacion);
    fila.appendChild(celdaResultado);
    tbody.appendChild(fila);
  }

  tabla.appendChild(thead);
  tabla.appendChild(tbody);
  contenedorResultados.appendChild(tabla);
}

btnGenerar.addEventListener("click", generarTabla);

numeroInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    generarTabla();
  }
});