const test = require('node:test');
const assert = require('node:assert');
const { importarCSV } = require('../src/importar.js');

test('CSV válido: carga código, nombre y existencia', () => {
  const r = importarCSV('codigo,nombre,existencia\n7501,Tornillo,10\n7502,Clavo,4.5\n');
  assert.deepEqual(r.errores, []);
  assert.equal(Object.keys(r.catalogo).length, 2);
  assert.equal(r.catalogo['7501'].existencia, 10);
  assert.equal(r.catalogo['7502'].nombre, 'Clavo');
});

test('acepta punto y coma y BOM', () => {
  const r = importarCSV('\uFEFFcodigo;nombre;existencia\n7501;Tornillo;3,5\n');
  assert.equal(r.catalogo['7501'].existencia, 3.5);
});

test('fila mala: se reporta con su número y las demás se cargan', () => {
  const r = importarCSV('codigo,nombre,existencia\n7501,A,1\n,B,2\n7503,C,xx\n7504,D,5\n');
  assert.equal(Object.keys(r.catalogo).length, 2);
  assert.equal(r.errores.length, 2);
  assert.match(r.errores[0], /Fila 3/);
  assert.match(r.errores[1], /Fila 4/);
});

test('sin columnas necesarias: error claro', () => {
  const r = importarCSV('a,b\n1,2\n');
  assert.equal(Object.keys(r.catalogo).length, 0);
  assert.equal(r.errores.length, 1);
});

test('archivo vacío: error', () => {
  assert.equal(importarCSV('').errores.length, 1);
});
