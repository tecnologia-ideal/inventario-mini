const test = require('node:test');
const assert = require('node:assert');
const { crearAlmacen } = require('../src/empresas.js');

function dosEmpresas() {
  const a = crearAlmacen();
  a.registrarUsuario('ana', 'Ana', 'ferreteria');
  a.registrarUsuario('beto', 'Beto', 'abarrotes');
  a.guardarCatalogo('ana', { F1: { nombre: 'Tornillo', existencia: 10 } });
  a.guardarCatalogo('beto', { B1: { nombre: 'Frijol', existencia: 20 } });
  a.contar('ana', 'F1', 4);
  a.contar('beto', 'B1', 7);
  return a;
}

test('cada usuario ve solo el catálogo de su empresa', () => {
  const a = dosEmpresas();
  assert.deepEqual(Object.keys(a.verCatalogo('ana')), ['F1']);
  assert.deepEqual(Object.keys(a.verCatalogo('beto')), ['B1']);
});

test('cada usuario ve solo el conteo de su empresa', () => {
  const a = dosEmpresas();
  assert.deepEqual(a.verConteo('ana'), [{ codigo: 'F1', cantidad: 4 }]);
  assert.deepEqual(a.verConteo('beto'), [{ codigo: 'B1', cantidad: 7 }]);
});

test('contar en una empresa no cambia la otra', () => {
  const a = dosEmpresas();
  a.contar('ana', 'F1', 1);
  assert.deepEqual(a.verConteo('beto'), [{ codigo: 'B1', cantidad: 7 }]);
});

test('importar catálogo nuevo en una empresa no pisa el de la otra', () => {
  const a = dosEmpresas();
  a.guardarCatalogo('ana', {});
  assert.deepEqual(Object.keys(a.verCatalogo('beto')), ['B1']);
});

test('usuario inexistente no puede leer ni escribir', () => {
  const a = dosEmpresas();
  assert.throws(() => a.verCatalogo('intruso'), /no autorizado/);
  assert.throws(() => a.verConteo('intruso'), /no autorizado/);
  assert.throws(() => a.contar('intruso', 'F1', 1), /no autorizado/);
  assert.throws(() => a.guardarCatalogo('intruso', {}), /no autorizado/);
});

test('el catálogo devuelto es una copia: modificarlo no altera el original', () => {
  const a = dosEmpresas();
  const c = a.verCatalogo('ana'); delete c.F1; c.X = 1;
  assert.deepEqual(Object.keys(a.verCatalogo('ana')), ['F1']);
});
