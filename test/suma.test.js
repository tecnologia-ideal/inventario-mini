const test = require('node:test');
const assert = require('node:assert');
const { sumaCantidades } = require('../src/suma.js');

test('suma todas las cantidades, incluida la última', () => {
  assert.strictEqual(sumaCantidades([{ codigo: 'A', cantidad: 2 }, { codigo: 'B', cantidad: 3 }]), 5);
});

test('lista de un solo conteo devuelve su cantidad (regresión)', () => {
  assert.strictEqual(sumaCantidades([{ codigo: 'A', cantidad: 7 }]), 7);
});

test('lista vacía devuelve 0', () => {
  assert.strictEqual(sumaCantidades([]), 0);
});
