const test = require('node:test');
const assert = require('node:assert');
const { maximoConteo } = require('../src/maximo.js');

test('máximo en la primera posición', () => {
  assert.equal(maximoConteo([9, 2, 3]), 9);
});

test('lista de un solo elemento', () => {
  assert.equal(maximoConteo([7]), 7);
});

test('máximo en medio y lista vacía', () => {
  assert.equal(maximoConteo([1, 8, 3]), 8);
  assert.equal(maximoConteo([]), 0);
});
