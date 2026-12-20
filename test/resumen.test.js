const test = require('node:test');
const assert = require('node:assert');
const { totalPorCodigo } = require('../src/resumen.js');

test('suma las cantidades por código', () => {
  const lineas = [
    { codigo: 'A', cantidad: 2 },
    { codigo: 'B', cantidad: 1.5 },
    { codigo: 'A', cantidad: 3 },
    { codigo: 'C', cantidad: 0 }
  ];
  assert.deepEqual(totalPorCodigo(lineas), { A: 5, B: 1.5 });
});
