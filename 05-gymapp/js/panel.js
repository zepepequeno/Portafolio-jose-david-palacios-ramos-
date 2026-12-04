import {
  getMembers,
  createMember,
  deleteMember,
  findMemberByDocument,
} from "./api.js";
import { validateMemberForm } from "./validators.js";

const form = document.getElementById("member-form");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("status-message");
const listEl = document.getElementById("members-list");
const logoutBtn = document.getElementById("logout-btn");

let isSubmitting = false;

function showAlert(options) {
  if (typeof Swal !== "undefined") {
    return Swal.fire(options);
  }
  window.alert(options.text || options.title || "");
  return Promise.resolve({ isConfirmed: true });
}

function setStatus(text) {
  statusEl.textContent = text;
}

function renderMembers(members) {
  listEl.innerHTML = "";

  if (!Array.isArray(members) || members.length === 0) {
    setStatus("No hay socios registrados");
    return;
  }

  setStatus("");

  members.forEach((member) => {
    const li = document.createElement("li");
    li.className = "member-item animate__animated animate__fadeIn";
    li.dataset.id = member.id;

    const infoDiv = document.createElement("div");
    const titleEl = document.createElement("strong");
    titleEl.textContent = member.name;

    const metaEl = document.createElement("div");
    metaEl.className = "member-meta";
    metaEl.textContent = `Documento: ${member.document} · Plan: ${member.plan}`;

    infoDiv.appendChild(titleEl);
    infoDiv.appendChild(metaEl);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-danger";
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", () => handleDelete(member, li));

    li.appendChild(infoDiv);
    li.appendChild(deleteBtn);
    listEl.appendChild(li);
  });
}

async function loadMembers() {
  setStatus("Cargando socios...");
  listEl.innerHTML = "";

  try {
    const members = await getMembers();
    renderMembers(members);
  } catch {
    setStatus("No pudimos conectar con el servidor");
    listEl.innerHTML = "";
  }
}

async function handleDelete(member, liElement) {
  const result = await showAlert({
    title: "Confirmar eliminación",
    text: `¿Seguro que deseas eliminar a ${member.name}?`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
  });

  if (!result.isConfirmed) return;

  try {
    await deleteMember(member.id);
    liElement.classList.remove("animate__fadeIn");
    liElement.classList.add("animate__fadeOut");
    setTimeout(() => {
      loadMembers();
    }, 250);

    await showAlert({
      title: "Socio eliminado",
      text: `${member.name} fue eliminado correctamente.`,
      icon: "success",
    });
  } catch (error) {
    await showAlert({
      title: "Error del servidor",
      text: error.message || "No pudimos conectar con el servidor",
      icon: "error",
    });
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  const formData = {
    name: form.name.value.trim(),
    document: form.document.value.trim(),
    birthDate: form.birthDate.value,
    plan: form.plan.value,
  };

  const validation = validateMemberForm(formData);
  if (!validation.ok) {
    await showAlert({
      title: "Validación",
      text: validation.mensaje,
      icon: "warning",
    });
    return;
  }

  isSubmitting = true;
  submitBtn.disabled = true;

  try {
    const existing = await findMemberByDocument(formData.document);
    if (existing) {
      await showAlert({
        title: "Documento duplicado",
        text: "Ya existe un socio registrado con ese número de documento.",
        icon: "error",
      });
      return;
    }

    await createMember(formData);
    form.reset();
    await loadMembers();

    await showAlert({
      title: "¡Socio inscrito!",
      text: `${formData.name} quedó registrado con éxito.`,
      icon: "success",
    });
  } catch (error) {
    await showAlert({
      title: "Error del servidor",
      text: error.message || "No pudimos conectar con el servidor",
      icon: "error",
    });
  } finally {
    isSubmitting = false;
    submitBtn.disabled = false;
  }
});

logoutBtn.addEventListener("click", () => {
  window.location.href = "./login.html";
});

loadMembers();
