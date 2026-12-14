// ROL C — BÚSQUEDA Y FILTROS (para equipos de tres)
// En parejas se puede dejar sin completar: los otros retos funcionan igualmente.
import { renderizar } from "./interfaz.js";

let busquedaActual = "";
let estadoActual = "todas";

export function filtrarIncidencias(incidencias) {
  const texto = busquedaActual.trim().toLowerCase();

  return incidencias.filter((incidencia) => {
    const coincideTexto = incidencia.titulo.toLowerCase().includes(texto);
    const coincideEstado =
      estadoActual === "todas" ||
      (estadoActual === "pendientes" && !incidencia.resuelta) ||
      (estadoActual === "resueltas" && incidencia.resuelta);

    return coincideTexto && coincideEstado;
  });
}

export function iniciarFiltros() {
  const busqueda = document.querySelector("#busqueda");
  const selectorEstado = document.querySelector("#filtro-estado");

  if (busqueda) {
    busqueda.addEventListener("input", () => {
      busquedaActual = busqueda.value;
      renderizar();
    });
  }

  if (selectorEstado) {
    selectorEstado.addEventListener("change", () => {
      estadoActual = selectorEstado.value;
      renderizar();
    });
  }
}
