const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { crearAlmacen } = require('../src/empresas.js');

const FECHA = new Date('2026-12-20T10:00:00.000Z');

function dosEmpresas() {
  const a = crearAlmacen({ reloj: () => FECHA });
  a.registrarUsuario('ana', 'Ana', 'ferreteria');
  a.registrarUsuario('beto', 'Beto', 'abarrotes');
  return a;
}

test('al guardar un conteo queda una fila con fecha, código, cantidad y usuario', () => {
  const a = dosEmpresas();
  a.contar('ana', 'F1', 2.5);
  assert.deepEqual(a.verHistorial('ana'), [
    { fecha: '2026-12-20T10:00:00.000Z', codigo: 'F1', cantidad: 2.5, usuario: 'ana' }
  ]);
});

test('cada conteo agrega su propia fila (no se suman en el historial)', () => {
  const a = dosEmpresas();
  a.contar('ana', 'F1', 4);
  a.contar('ana', 'F1', 1);
  assert.deepEqual(a.verHistorial('ana').map(h => h.cantidad), [4, 1]);
  assert.deepEqual(a.verConteo('ana'), [{ codigo: 'F1', cantidad: 5 }]);
});

test('cada empresa solo ve sus propios conteos en el historial', () => {
  const a = dosEmpresas();
  a.contar('ana', 'F1', 4);
  a.contar('beto', 'B1', 0.75);
  assert.deepEqual(a.verHistorial('ana').map(h => h.codigo), ['F1']);
  assert.deepEqual(a.verHistorial('beto').map(h => h.codigo), ['B1']);
});

test('usuario no registrado no puede ver el historial', () => {
  const a = dosEmpresas();
  a.contar('ana', 'F1', 4);
  assert.throws(() => a.verHistorial('intruso'), /no autorizado/);
});

test('un conteo inválido no deja fila en el historial', () => {
  const a = dosEmpresas();
  assert.throws(() => a.contar('ana', 'F1', 0));
  assert.throws(() => a.contar('ana', '  ', 3), /Falta el código/);
  assert.deepEqual(a.verHistorial('ana'), []);
});

test('modificar el historial devuelto no cambia el guardado', () => {
  const a = dosEmpresas();
  a.contar('ana', 'F1', 4);
  a.verHistorial('ana')[0].cantidad = 999;
  assert.equal(a.verHistorial('ana')[0].cantidad, 4);
});

test('la migración crea la tabla con RLS por empresa y sin update/delete', () => {
  const dir = path.join(__dirname, '..', 'supabase', 'migrations');
  const archivo = fs.readdirSync(dir).find(f => f.endsWith('_conteos_historial.sql'));
  assert.ok(archivo, 'falta la migración');
  const sql = fs.readFileSync(path.join(dir, archivo), 'utf8').toLowerCase();
  for (const col of ['empresa_id', 'fecha', 'codigo_articulo', 'cantidad', 'usuario_id']) {
    assert.match(sql, new RegExp(`\\n\\s*${col}\\s`), `falta la columna ${col}`);
  }
  assert.match(sql, /cantidad\s+numeric/);
  assert.match(sql, /enable row level security/);
  assert.match(sql, /app_metadata' ->> 'empresa_id'/);
  assert.doesNotMatch(sql, /for (update|delete|all)/);
  assert.doesNotMatch(sql, /\b(drop|truncate|delete from|alter column)\b/);
});
