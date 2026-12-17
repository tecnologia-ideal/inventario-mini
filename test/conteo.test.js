const test = require('node:test');
const assert = require('node:assert');
const { crearConteo, CATALOGO_EJEMPLO } = require('../src/conteo.js');

test('código existente con cantidad: queda guardado', () => {
  const c = crearConteo(CATALOGO_EJEMPLO);
  const r = c.capturar('7501', 3);
  assert.equal(r.cantidad, 3);
  assert.equal(r.encontrado, true);
  assert.equal(c.lineas().length, 1);
});

test('código inexistente: se marca no encontrado y se guarda igual', () => {
  const c = crearConteo(CATALOGO_EJEMPLO);
  const r = c.capturar('9999', 2);
  assert.equal(r.encontrado, false);
  assert.equal(c.lineas().length, 1);
});

test('mismo código dos veces: se suman las cantidades', () => {
  const c = crearConteo(CATALOGO_EJEMPLO);
  c.capturar('7502', 2);
  const r = c.capturar('7502', 5);
  assert.equal(r.cantidad, 7);
  assert.equal(c.lineas().length, 1);
});

test('cantidad inválida o código vacío: error', () => {
  const c = crearConteo(CATALOGO_EJEMPLO);
  assert.throws(() => c.capturar('7501', 0));
  assert.throws(() => c.capturar('', 1));
});
