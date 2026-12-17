const test = require('node:test');
const assert = require('node:assert');
const { diferenciasACSV } = require('../src/exportar.js');
const { importarCSV } = require('../src/importar.js');

test('exporta encabezado y una fila por artículo', () => {
  const csv = diferenciasACSV([{ codigo: 'A', nombre: 'Tornillo', teorico: 10, fisico: 8, diferencia: -2, estado: 'faltante' }]);
  const l = csv.replace('\uFEFF', '').trim().split('\r\n');
  assert.equal(l[0], 'codigo,nombre,teorico,fisico,diferencia,estado');
  assert.equal(l[1], 'A,Tornillo,10,8,-2,faltante');
});

test('nombres con comas o comillas se protegen', () => {
  const csv = diferenciasACSV([{ codigo: 'B', nombre: 'Clavo 2", caja', teorico: 1, fisico: 1, diferencia: 0, estado: 'igual' }]);
  assert.match(csv, /"Clavo 2"", caja"/);
});

test('sin diferencias: solo encabezado', () => {
  assert.equal(diferenciasACSV([]).replace('\uFEFF', '').trim(), 'codigo,nombre,teorico,fisico,diferencia,estado');
});
