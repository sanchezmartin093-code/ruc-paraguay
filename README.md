# Validador de RUC paraguayo (Módulo 11)

Herramienta open source y sin dependencias para **validar el dígito verificador de un RUC de Paraguay** y calcular el DV esperado con el algoritmo Módulo 11.

- **Demo web:** <https://sanchezmartin093-code.github.io/ruc-paraguay/>
- **Librería:** [`ruc.js`](ruc.js) (ESM, JavaScript puro)
- **Tests:** `npm test` (Node.js 20+, sin instalar dependencias)
- **Licencia:** MIT

## Qué hace

- `calculateDv("80012345")` → `0`
- `validateRuc("80012345-0")` → `{ valid: true, base: "80012345", dv: 0, expectedDv: 0 }`
- `validateRuc("45678901-4")` → válido
- Acepta `base-DV` (`80012345-0`) o nueve dígitos seguidos (`800123450`).
- `validateRucOrCi("4.123.456")` acepta cédula de identidad de 5 a 8 dígitos (la CI paraguaya no tiene DV).
- No consulta la DNIT/SET ni confirma si el RUC está activo: solo valida formato y dígito verificador.

## Algoritmo

1. Tomar la base del RUC (5 a 8 dígitos, sin guion ni DV).
2. Multiplicar cada dígito de derecha a izquierda por los pesos `2, 3, 4, 5, 6, 7, 8, 9, 10, 11` (ciclar en 2 si hay más dígitos).
3. Sumar los productos y calcular el resto módulo 11.
4. Si el resto es `0` o `1`, el DV es `0`; si no, `11 − resto`.

Ejemplo: `80012345` → `5×2 + 4×3 + 3×4 + 2×5 + 1×6 + 0×7 + 0×8 + 8×9 = 122` → `122 % 11 = 1`; como el resto es 0 o 1, el DV es `0` → `80012345-0`.

## Uso

```js
import { validateRuc, calculateDv, validateRucOrCi } from "./ruc.js";

validateRuc("80012345-0"); // { valid: true, base: "80012345", dv: 0, expectedDv: 0 }
calculateDv("80012345");   // 0
validateRucOrCi("4.123.456"); // { valid: true, kind: "CI", value: "4123456" }
```

## Autor

Herramienta open source mantenida por **AMPARAL**:

- **AMPARAL Portal** — software de gestión clínica, historia clínica electrónica y facturación electrónica SIFEN en Paraguay: <https://amparal.com/>
- **AMPARAL Directorio** — guía médica pública y gratuita de Paraguay: <https://amparal.com/directorio>
