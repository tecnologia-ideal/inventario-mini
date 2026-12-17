// Importa el CSV de existencias teóricas.
// Formato esperado (con encabezado): codigo,nombre,existencia
// Acepta coma o punto y coma, y comillas simples en los textos.
function dividirLinea(linea, sep) {
  const celdas = []; let actual = ''; let comillas = false;
  for (const ch of linea) {
    if (ch === '"') comillas = !comillas;
    else if (ch === sep && !comillas) { celdas.push(actual.trim()); actual = ''; }
    else actual += ch;
  }
  celdas.push(actual.trim());
  return celdas;
}

function importarCSV(texto) {
  const limpio = String(texto).replace(/^\uFEFF/, '');
  const filas = limpio.split(/\r?\n/).filter(l => l.trim() !== '');
  const errores = [];
  const catalogo = Object.create(null);
  if (filas.length === 0) return { catalogo, errores: ['El archivo está vacío'] };
  const sep = filas[0].includes(';') ? ';' : ',';
  const enc = dividirLinea(filas[0], sep).map(c => c.toLowerCase());
  const iCodigo = enc.indexOf('codigo'), iNombre = enc.indexOf('nombre'), iExist = enc.indexOf('existencia');
  if (iCodigo < 0 || iExist < 0) {
    return { catalogo, errores: ['Faltan columnas: se necesitan "codigo" y "existencia" (y opcional "nombre")'] };
  }
  filas.slice(1).forEach((linea, n) => {
    const c = dividirLinea(linea, sep);
    const codigo = (c[iCodigo] || '').trim();
    const existencia = Number((c[iExist] || '').replace(',', '.'));
    if (!codigo) { errores.push(`Fila ${n + 2}: falta el código`); return; }
    if (!Number.isFinite(existencia)) { errores.push(`Fila ${n + 2}: existencia inválida`); return; }
    catalogo[codigo] = { nombre: iNombre >= 0 ? (c[iNombre] || '') : '', existencia };
  });
  return { catalogo, errores };
}

if (typeof module !== 'undefined') module.exports = { importarCSV };
