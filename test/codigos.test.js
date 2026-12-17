const test = require('node:test');
const assert = require('node:assert');
const { importarCSV } = require('../src/importar.js');
const { crearConteo } = require('../src/conteo.js');

test('código "__proto__" en el CSV se carga como un código normal', () => {
  const r = importarCSV('codigo,nombre,existencia\n__proto__,X,1\n');
  assert.equal(Object.keys(r.catalogo).length, 1);
  assert.equal(r.catalogo['__proto__'].existencia, 1);
});

test('códigos como toString o constructor no cuentan como encontrados', () => {
  const c = crearConteo({});
  assert.equal(c.capturar('toString', 1).encontrado, false);
  assert.equal(c.capturar('constructor', 1).encontrado, false);
});
