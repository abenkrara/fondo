// ROL C — BÚSQUEDA Y FILTROS (para equipos de tres)
// En parejas se puede dejar sin completar: los otros retos funcionan igualmente.
import { renderizar } from "./interfaz.js";

let busquedaActual = "";
let estadoActual = "todas";

export function filtrarIncidencias(incidencias) {
  // RETO C1 — Debe devolver únicamente las incidencias visibles.
  // Pistas: filter(), includes(), toLowerCase().
  // Debe respetar busquedaActual y estadoActual ("todas", "pendientes", "resueltas").
  // De momento devolvemos todas: así la base funciona aunque C no esté terminado.
  return incidencias;
}

export function iniciarFiltros() {
  const busqueda = document.querySelector("#busqueda");
  const selectorEstado = document.querySelector("#filtro-estado");

  // RETO C2 — Registra los siguientes eventos:
  // - "input" en busqueda: actualiza busquedaActual y llama a renderizar().
  // - "change" en selectorEstado: actualiza estadoActual y llama a renderizar().
  // PISTA: busqueda.value, selectorEstado.value

  void busqueda;
  void selectorEstado;
  void busquedaActual;
  void estadoActual;
  void renderizar;
}
