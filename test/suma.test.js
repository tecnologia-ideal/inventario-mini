const test = require('node:test');
const assert = require('node:assert');
const { sumaCantidades } = require('../src/suma.js');

test('suma todas las cantidades, incluida la última', () => {
  assert.strictEqual(sumaCantidades([{ codigo: 'A', cantidad: 2 }, { codigo: 'B', cantidad: 3 }]), 5);
});

test('una lista de un solo conteo devuelve su cantidad', () => {
  assert.strictEqual(sumaCantidades([{ codigo: 'A', cantidad: 4 }]), 4);
});

test('una lista vacía suma cero', () => {
  assert.strictEqual(sumaCantidades([]), 0);
});
