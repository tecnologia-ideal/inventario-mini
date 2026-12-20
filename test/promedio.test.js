const test = require('node:test');
const assert = require('node:assert');
const { promedioConteos } = require('../src/promedio.js');

test('promedio de conteos conocidos', () => {
  assert.equal(promedioConteos([10]), 10);
  assert.equal(promedioConteos([10, 20]), 15);
  assert.equal(promedioConteos([4, 6, 8]), 6);
});

test('entrada inválida o vacía devuelve 0', () => {
  assert.equal(promedioConteos([]), 0);
  assert.equal(promedioConteos(null), 0);
  assert.equal(promedioConteos(undefined), 0);
  assert.equal(promedioConteos('10'), 0);
});
