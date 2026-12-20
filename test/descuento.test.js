const test = require('node:test');
const assert = require('node:assert');
const { precioConDescuento } = require('../src/descuento.js');

test('aplica el descuento en porcentaje', () => {
  assert.strictEqual(precioConDescuento(200, 10), 180);
});
