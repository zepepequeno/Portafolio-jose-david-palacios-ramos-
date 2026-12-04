import { API_URL } from "./config.js";

const MEMBERS_ENDPOINT = `${API_URL}/members`;

export async function getMembers() {
  const response = await fetch(MEMBERS_ENDPOINT);
  if (!response.ok) {
    throw new Error(`Error al obtener socios (HTTP ${response.status})`);
  }
  return response.json();
}

export async function createMember(member) {
  const response = await fetch(MEMBERS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(member),
  });

  if (!response.ok) {
    throw new Error(`Error al inscribir socio (HTTP ${response.status})`);
  }

  return response.json();
}

export async function deleteMember(id) {
  const response = await fetch(
    `${MEMBERS_ENDPOINT}/${encodeURIComponent(id)}`,
    {
      method: "DELETE",
    },
  );

  if (!response.ok) {
    throw new Error(`Error al eliminar socio (HTTP ${response.status})`);
  }

  return true;
}

export async function findMemberByDocument(document) {
  const response = await fetch(
    `${MEMBERS_ENDPOINT}?document=${encodeURIComponent(document)}`,
  );
  if (!response.ok) {
    throw new Error(`Error al consultar documento (HTTP ${response.status})`);
  }
  const matches = await response.json();
  return matches.find((m) => String(m.document) === String(document)) || null;
}
