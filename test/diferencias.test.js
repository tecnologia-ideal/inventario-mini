const test = require('node:test');
const assert = require('node:assert');
const { calcularDiferencias } = require('../src/diferencias.js');

const cat = { A: { nombre: 'Tornillo', existencia: 10 }, B: { nombre: 'Clavo', existencia: 5 }, C: { nombre: 'Pegamento', existencia: 2 } };

test('igual, faltante y sobrante', () => {
  const f = calcularDiferencias(cat, [{ codigo: 'A', cantidad: 10 }, { codigo: 'B', cantidad: 3 }, { codigo: 'C', cantidad: 4 }]);
  const por = Object.fromEntries(f.map(x => [x.codigo, x]));
  assert.equal(por.A.estado, 'igual');
  assert.equal(por.B.diferencia, -2); assert.equal(por.B.estado, 'faltante');
  assert.equal(por.C.diferencia, 2); assert.equal(por.C.estado, 'sobrante');
});

test('artículo no contado cuenta como 0 físico', () => {
  const f = calcularDiferencias(cat, [{ codigo: 'A', cantidad: 10 }]);
  const b = f.find(x => x.codigo === 'B');
  assert.equal(b.fisico, 0); assert.equal(b.diferencia, -5);
});

test('código contado que no está en el catálogo: se muestra como no encontrado', () => {
  const f = calcularDiferencias(cat, [{ codigo: 'Z', cantidad: 3 }]);
  const z = f.find(x => x.codigo === 'Z');
  assert.equal(z.estado, 'no encontrado'); assert.equal(z.teorico, 0); assert.equal(z.diferencia, 3);
});
