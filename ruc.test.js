import test from "node:test";
import assert from "node:assert/strict";
import { calculateDv, validateRuc, validateRucOrCi } from "./ruc.js";

test("calculateDv: ejemplos verificados de RUC paraguayo", () => {
  assert.equal(calculateDv("80012345"), 0);
  assert.equal(calculateDv("45678901"), 4);
  assert.equal(calculateDv(" 80012345 "), 0);
});

test("calculateDv: rechaza bases con formato inválido", () => {
  assert.throws(() => calculateDv("123-4"));
  assert.throws(() => calculateDv("123456789"));
  assert.throws(() => calculateDv("8001234A"));
  assert.throws(() => calculateDv(""));
});

test("validateRuc: acepta base-DV correcto con o sin guion", () => {
  assert.equal(validateRuc("80012345-0").valid, true);
  assert.equal(validateRuc("45678901-4").valid, true);
  assert.equal(validateRuc(" 80012345-0 ").valid, true);
  assert.equal(validateRuc("800123450").valid, true);
});

test("validateRuc: rechaza DV incorrecto e informa el esperado", () => {
  const result = validateRuc("80012345-9");
  assert.equal(result.valid, false);
  assert.equal(result.expectedDv, 0);
  assert.equal(result.dv, 9);
  assert.match(result.reason || "", /DV es 0/);
});

test("validateRuc: rechaza formatos inválidos", () => {
  assert.equal(validateRuc("80012345").valid, false);
  assert.equal(validateRuc("123-4").valid, false);
  assert.equal(validateRuc("80012345-A").valid, false);
  assert.equal(validateRuc("123456789-1").valid, false);
  assert.equal(validateRuc("").valid, false);
});

test("validateRucOrCi: acepta RUC, CI normalizada y rechaza basura", () => {
  assert.deepEqual(validateRucOrCi("80012345-0"), { valid: true, kind: "RUC", value: "80012345-0" });
  assert.deepEqual(validateRucOrCi(" 4.123.456 "), { valid: true, kind: "CI", value: "4123456" });
  assert.equal(validateRucOrCi("4123456").valid, true);
  assert.equal(validateRucOrCi("80012345-9").valid, false);
  assert.equal(validateRucOrCi("12").valid, false);
  assert.equal(validateRucOrCi("abc").valid, false);
  assert.equal(validateRucOrCi("").valid, false);
});
