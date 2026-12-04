export function validateRequiredFields({ name, document, birthDate, plan }) {
  if (
    !String(name || "").trim() ||
    !String(document || "").trim() ||
    !String(birthDate || "").trim() ||
    !String(plan || "").trim()
  ) {
    return { ok: false, mensaje: "Todos los campos son obligatorios." };
  }
  return { ok: true, mensaje: "" };
}

export function validateDocument(document) {
  const cleanDoc = String(document || "").trim();
  if (!/^\d{6,10}$/.test(cleanDoc)) {
    return {
      ok: false,
      mensaje:
        "El documento solo debe contener números y tener entre 6 y 10 dígitos.",
    };
  }
  return { ok: true, mensaje: "" };
}

function parseLocalDate(dateStr) {
  const parts = String(dateStr || "").split("-");
  if (parts.length !== 3) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]);
  const day = Number(parts[2]);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

export function validateBirthDate(birthDateStr) {
  const birthDate = parseLocalDate(birthDateStr);
  if (!birthDate || Number.isNaN(birthDate.getTime())) {
    return { ok: false, mensaje: "Ingresa una fecha de nacimiento válida." };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (birthDate > today) {
    return {
      ok: false,
      mensaje: "La fecha de nacimiento no puede ser futura.",
    };
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }

  if (age < 18) {
    return {
      ok: false,
      mensaje: "Debe inscribirse con un acudiente en la recepción.",
    };
  }

  return { ok: true, mensaje: "" };
}

export function validateMemberForm(data) {
  const checks = [
    validateRequiredFields(data),
    validateDocument(data.document),
    validateBirthDate(data.birthDate),
  ];

  for (const check of checks) {
    if (!check.ok) return check;
  }

  return { ok: true, mensaje: "" };
}
