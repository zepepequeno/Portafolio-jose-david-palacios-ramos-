const inputTarea = document.querySelector("#input-tarea");
const resultadoTarea = document.querySelector("#resultado-tarea");

inputTarea.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    const tarea = inputTarea.value.trim();

    if (tarea !== "") {
      resultadoTarea.textContent = `Nueva tarea: ${tarea}`;
      inputTarea.value = "";
    }
  }
});
