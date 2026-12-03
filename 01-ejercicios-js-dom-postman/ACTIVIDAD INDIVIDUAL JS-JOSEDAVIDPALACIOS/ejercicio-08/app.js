const productoInput = document.querySelector("#productoInput");
const btnAgregar = document.querySelector("#btnAgregar");
const listaProductos = document.querySelector("#listaProductos");
const mensajeAviso = document.querySelector("#mensajeAviso");

function agregarProducto() {
  const texto = productoInput.value.trim();

  if (texto === "") {
    mensajeAviso.textContent = "Escribe un producto antes de agregar.";
    productoInput.focus();
    return;
  }

  mensajeAviso.textContent = "";

  const item = document.createElement("li");
  item.className = "list-group-item";
  item.textContent = texto;

  listaProductos.appendChild(item);

  productoInput.value = "";
  productoInput.focus();
}

btnAgregar.addEventListener("click", agregarProducto);

productoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    agregarProducto();
  }
});