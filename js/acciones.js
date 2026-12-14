// ROL B — DELEGACIÓN DE EVENTOS
// Solo debes modificar este archivo durante tu primer reto.
import { alternarResuelta, eliminarIncidencia } from "./estado.js";
import { renderizar, mostrarMensaje } from "./interfaz.js";

export function iniciarAcciones() {
  const lista = document.querySelector("#lista-incidencias");

  // RETO B — Completa estos pasos:
  // 1. Registra UN SOLO listener "click" en lista.
  // 2. Localiza el botón pulsado con evento.target.closest("button[data-accion]").
  // 3. Si no hay botón, o no está dentro de lista, no hagas nada.
  // 4. Lee boton.dataset.accion y Number(boton.dataset.id).
  // 5. Si la acción es "alternar": alternarResuelta(id).
  // 6. Si la acción es "eliminar": eliminarIncidencia(id).
  // 7. Tras un cambio correcto, llama a renderizar() y mostrarMensaje().
  if (!lista) return;

  lista.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-accion]");
    if (!boton || !lista.contains(boton)) return;

    const accion = boton.dataset.accion;
    const id = Number(boton.dataset.id);

    if (accion === "alternar") {
      alternarResuelta(id);
      renderizar();
      mostrarMensaje("Estado de la incidencia actualizado.");
    } else if (accion === "eliminar") {
      eliminarIncidencia(id);
      renderizar();
      mostrarMensaje("Incidencia eliminada correctamente.");
    }
  });
}


  // PISTA: lista.addEventListener("click", evento => { ... });
  // PISTA: if (!boton || !lista.contains(boton)) return;

  // Mientras esta función esté incompleta, las tarjetas se ven pero no reaccionan.
  void lista;
  void alternarResuelta;
  void eliminarIncidencia;
  void renderizar;
  void mostrarMensaje;

