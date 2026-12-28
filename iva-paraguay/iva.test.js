import test from "node:test";
import assert from "node:assert/strict";
import { addIva, extractIva, formatPyg } from "./iva.js";

test("IVA 10%: suma y extrae sobre ejemplos verificados", () => {
  assert.deepEqual(addIva(1000000, 10), { base: 1000000, rate: 10, iva: 100000, total: 1100000 });
  assert.deepEqual(extractIva(1100000, 10), { base: 1000000, rate: 10, iva: 100000, total: 1100000 });
});

test("IVA 5%: suma y extrae sobre ejemplos verificados", () => {
  assert.deepEqual(addIva(1000000, 5), { base: 1000000, rate: 5, iva: 50000, total: 1050000 });
  assert.deepEqual(extractIva(1050000, 5), { base: 1000000, rate: 5, iva: 50000, total: 1050000 });
});

test("IVA: redondea guaraníes y rechaza entradas inválidas", () => {
  assert.deepEqual(addIva(12345, 10), { base: 12345, rate: 10, iva: 1235, total: 13580 });
  assert.throws(() => addIva(100, 7));
  assert.throws(() => extractIva(-1, 10));
  assert.throws(() => addIva("abc", 10));
});

test("formatPyg: separa miles con punto", () => {
  assert.equal(formatPyg(1100000), "Gs. 1.100.000");
  assert.equal(formatPyg(50000), "Gs. 50.000");
});
