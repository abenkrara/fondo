// BASE RESUELTA (no modificar en los retos A/B/C)
// El estado es la fuente de verdad: los botones no editan directamente las tarjetas.
const incidencias = [
  { id: 1, titulo: "Revisar el formulario de acceso", prioridad: "alta", resuelta: false },
  { id: 2, titulo: "Corregir el menú de navegación", prioridad: "media", resuelta: false },
  { id: 3, titulo: "Probar el diseño en móvil", prioridad: "baja", resuelta: true }
];
let siguienteId = 4;

export function obtenerIncidencias() {
  return incidencias.map(incidencia => ({ ...incidencia }));
}

export function crearIncidencia({ titulo, prioridad }) {
  if (typeof titulo !== "string" || titulo.trim().length < 3) return null;
  if (!["baja", "media", "alta"].includes(prioridad)) return null;
  const nueva = { id: siguienteId++, titulo: titulo.trim(), prioridad, resuelta: false };
  incidencias.push(nueva);
  return { ...nueva };
}

export function alternarResuelta(id) {
  const incidencia = incidencias.find(item => item.id === id);
  if (!incidencia) return false;
  incidencia.resuelta = !incidencia.resuelta;
  return true;
}

export function eliminarIncidencia(id) {
  const posicion = incidencias.findIndex(item => item.id === id);
  if (posicion === -1) return false;
  incidencias.splice(posicion, 1);
  return true;
}
