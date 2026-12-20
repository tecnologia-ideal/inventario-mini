// Separación de datos por empresa.
// Regla: cada dato (catálogo, conteo) vive bajo el id de UNA empresa, y toda lectura o
// escritura pasa por un usuario que pertenece a esa empresa. Un usuario nunca puede
// pedir datos de otra empresa: no existe forma de indicar otra empresa en las funciones.
// OJO: esto es la lógica del producto. La separación real contra ataques en producción
// debe repetirse en la base de datos (políticas RLS de Supabase) cuando exista backend.
function copiaProfunda(obj) { return JSON.parse(JSON.stringify(obj)); }

// Historial: cada conteo guardado agrega una fila { fecha, codigo, cantidad, usuario }
// a la empresa del usuario (igual que la tabla conteos_historial en supabase/migrations).
// Solo se agregan filas; no hay forma de cambiarlas ni borrarlas.
function crearAlmacen({ reloj = () => new Date() } = {}) {
  const usuarios = new Map();  // id -> { id, nombre, empresaId }
  const datos = new Map();     // empresaId -> { catalogo, conteo: Map, historial: [] }

  function datosDe(empresaId) {
    if (!datos.has(empresaId)) datos.set(empresaId, { catalogo: {}, conteo: new Map(), historial: [] });
    return datos.get(empresaId);
  }
  function empresaDe(usuarioId) {
    const u = usuarios.get(usuarioId);
    if (!u) throw new Error('Usuario no autorizado');
    return u.empresaId;
  }

  return {
    registrarUsuario(id, nombre, empresaId) {
      if (!id || !empresaId) throw new Error('Faltan datos del usuario');
      if (usuarios.has(id)) throw new Error('El usuario ya existe');
      usuarios.set(id, { id, nombre, empresaId });
    },
    guardarCatalogo(usuarioId, catalogo) {
      datosDe(empresaDe(usuarioId)).catalogo = copiaProfunda(catalogo);
    },
    verCatalogo(usuarioId) {
      return copiaProfunda(datosDe(empresaDe(usuarioId)).catalogo);
    },
    contar(usuarioId, codigo, cantidad) {
      if (typeof cantidad !== 'number' || !Number.isFinite(cantidad) || cantidad <= 0) throw new Error('La cantidad debe ser un número mayor a 0');
      codigo = String(codigo ?? '').trim();
      if (!codigo) throw new Error('Falta el código');
      const d = datosDe(empresaDe(usuarioId));
      d.conteo.set(codigo, (d.conteo.get(codigo) || 0) + cantidad);
      d.historial.push({ fecha: reloj().toISOString(), codigo, cantidad, usuario: usuarioId });
    },
    verHistorial(usuarioId) {
      return datosDe(empresaDe(usuarioId)).historial.map(h => ({ ...h }));
    },
    verConteo(usuarioId) {
      return [...datosDe(empresaDe(usuarioId)).conteo].map(([codigo, cantidad]) => ({ codigo, cantidad }));
    }
  };
}

if (typeof module !== 'undefined') module.exports = { crearAlmacen };
