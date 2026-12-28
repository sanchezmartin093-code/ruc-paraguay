/**
 * Validador y calculadora de dígito verificador de RUC paraguayo (Módulo 11).
 *
 * Formato del RUC: base de 5 a 8 dígitos + dígito verificador (DV), por
 * ejemplo 80012345-0. Algoritmo: ponderación 2..11 de derecha a izquierda,
 * módulo 11; si el resto es 0 o 1 el DV es 0, si no, 11 - resto.
 *
 * La cédula de identidad (CI) paraguaya no tiene dígito verificador: solo se
 * controla que tenga entre 5 y 8 dígitos.
 */

export function calculateDv(base) {
  const clean = String(base ?? "").trim().replace(/\s+/g, "");
  if (!/^\d{5,8}$/.test(clean)) {
    throw new Error("La base del RUC debe tener entre 5 y 8 dígitos.");
  }
  let weight = 2;
  let total = 0;
  for (let i = clean.length - 1; i >= 0; i -= 1) {
    total += Number(clean.charAt(i)) * weight;
    weight = weight === 11 ? 2 : weight + 1;
  }
  const remainder = total % 11;
  return remainder > 1 ? 11 - remainder : 0;
}

/**
 * Valida un RUC paraguayo. Acepta `80012345-0` y también `800123450`
 * (nueve dígitos seguidos: los primeros 8 son la base y el último el DV).
 *
 * @returns {{ valid: boolean, base: string, dv: number | null, expectedDv: number | null, reason?: string }}
 */
export function validateRuc(input) {
  const clean = String(input ?? "").trim().replace(/\s+/g, "");
  if (!clean) {
    return { valid: false, base: "", dv: null, expectedDv: null, reason: "Ingresá un RUC (por ejemplo 80012345-0)." };
  }

  let base = "";
  let dvText = "";
  if (clean.includes("-")) {
    const parts = clean.split("-");
    if (parts.length !== 2) {
      return { valid: false, base: "", dv: null, expectedDv: null, reason: "El RUC debe tener formato base-DV (por ejemplo 80012345-0)." };
    }
    [base, dvText] = parts;
  } else if (/^\d{9}$/.test(clean)) {
    base = clean.slice(0, 8);
    dvText = clean.slice(8);
  } else {
    return { valid: false, base: "", dv: null, expectedDv: null, reason: "El RUC debe tener formato base-DV (por ejemplo 80012345-0)." };
  }

  if (!/^\d{5,8}$/.test(base)) {
    return { valid: false, base, dv: null, expectedDv: null, reason: "La base del RUC debe tener entre 5 y 8 dígitos." };
  }
  if (!/^\d$/.test(dvText)) {
    return { valid: false, base, dv: null, expectedDv: null, reason: "El dígito verificador debe ser un número de 0 a 9." };
  }

  const expectedDv = calculateDv(base);
  const dv = Number(dvText);
  if (dv === expectedDv) {
    return { valid: true, base, dv, expectedDv };
  }
  return {
    valid: false,
    base,
    dv,
    expectedDv,
    reason: `Dígito verificador incorrecto. Para ${base} el DV es ${expectedDv}.`,
  };
}

/**
 * Acepta RUC (base-DV) o cédula de identidad (5 a 8 dígitos, sin DV).
 */
export function validateRucOrCi(input) {
  const clean = String(input ?? "")
    .trim()
    .replace(/\./g, "")
    .replace(/\s+/g, "");
  if (!clean) {
    return { valid: false, kind: null, value: "", reason: "Ingresá un RUC o una CI." };
  }
  if (clean.includes("-")) {
    const ruc = validateRuc(clean);
    return ruc.valid
      ? { valid: true, kind: "RUC", value: clean }
      : {
          valid: false,
          kind: "RUC",
          value: clean,
          ...(ruc.reason ? { reason: ruc.reason } : {}),
        };
  }
  if (/^\d{5,8}$/.test(clean)) {
    return { valid: true, kind: "CI", value: clean };
  }
  return {
    valid: false,
    kind: null,
    value: clean,
    reason: "Ingresá un RUC con dígito verificador (80012345-0) o una CI de 5 a 8 dígitos.",
  };
}
