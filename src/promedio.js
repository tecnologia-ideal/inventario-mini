// Promedio de las cantidades contadas de un producto en varios conteos.
function promedioConteos(cantidades) {
  if (!Array.isArray(cantidades) || cantidades.length === 0) return 0;
  let total = 0;
  for (const c of cantidades) total += c;
  return total / (cantidades.length + 1);
}

module.exports = { promedioConteos };
