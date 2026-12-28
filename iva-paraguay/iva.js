/**
 * Calculadora de IVA paraguayo (10% y 5%).
 * Montos en guaraníes (PYG) redondeados al entero.
 */

const RATES = [5, 10];

function assertRate(rate) {
  const n = Number(rate);
  if (!RATES.includes(n)) throw new Error("La tasa de IVA debe ser 5 o 10.");
  return n;
}

function assertAmount(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n < 0) throw new Error("Ingresá un monto válido mayor o igual a 0.");
  return n;
}

export function addIva(amount, rate) {
  const base = assertAmount(amount);
  const r = assertRate(rate);
  const iva = Math.round((base * r) / 100);
  return { base, rate: r, iva, total: base + iva };
}

export function extractIva(total, rate) {
  const gross = assertAmount(total);
  const r = assertRate(rate);
  const base = Math.round(gross / (1 + r / 100));
  return { base, rate: r, iva: gross - base, total: gross };
}

export function formatPyg(value) {
  const n = Math.round(Number(value) || 0);
  return "Gs. " + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
