const test = require('node:test');
const assert = require('node:assert');
const { totalPorCodigo } = require('../src/resumen.js');

// Copia a objeto normal para comparar (el resultado no tiene prototipo).
const plano = (o) => ({ ...o });

test('suma las cantidades por código', () => {
  const lineas = [
    { codigo: 'A', cantidad: 2 },
    { codigo: 'B', cantidad: 1.5 },
    { codigo: 'A', cantidad: 3 },
    { codigo: 'C', cantidad: 0 }
  ];
  assert.deepStrictEqual(plano(totalPorCodigo(lineas)), { A: 5, B: 1.5, C: 0 });
});

test('incluye la última línea (regresión)', () => {
  assert.deepStrictEqual(plano(totalPorCodigo([{ codigo: 'A', cantidad: 2 }])), { A: 2 });
  const lineas = [
    { codigo: 'A', cantidad: 2 },
    { codigo: 'B', cantidad: 1 },
    { codigo: 'A', cantidad: 4 }
  ];
  assert.deepStrictEqual(plano(totalPorCodigo(lineas)), { A: 6, B: 1 });
});

test('historial vacío devuelve resumen vacío', () => {
  assert.deepStrictEqual(plano(totalPorCodigo([])), {});
});

test('códigos que coinciden con propiedades heredadas (regresión)', () => {
  const lineas = [
    { codigo: 'constructor', cantidad: 1 },
    { codigo: 'toString', cantidad: 2 },
    { codigo: '__proto__', cantidad: 3 },
    { codigo: 'constructor', cantidad: 4 },
    { codigo: '__proto__', cantidad: 5 }
  ];
  const r = totalPorCodigo(lineas);
  assert.strictEqual(r.constructor, 5);
  assert.strictEqual(r.toString, 2);
  assert.strictEqual(r['__proto__'], 8);
  assert.deepStrictEqual(Object.keys(r).sort(), ['__proto__', 'constructor', 'toString']);
});
