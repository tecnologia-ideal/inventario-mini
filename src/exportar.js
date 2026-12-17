// Convierte las diferencias en un archivo CSV (abre en Excel; Microsip lo usa como referencia).
function celda(v) {
  const s = String(v ?? '');
  return /[",;\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function diferenciasACSV(filas) {
  const enc = ['codigo', 'nombre', 'teorico', 'fisico', 'diferencia', 'estado'];
  const cuerpo = filas.map(f => enc.map(k => celda(f[k])).join(','));
  return '\uFEFF' + [enc.join(','), ...cuerpo].join('\r\n') + '\r\n';
}

if (typeof module !== 'undefined') module.exports = { diferenciasACSV };
