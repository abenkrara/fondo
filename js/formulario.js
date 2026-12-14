// ROL A — FORMULARIO
// Solo debes modificar este archivo durante tu primer reto.
import { crearIncidencia } from "./estado.js";
import { renderizar, mostrarMensaje } from "./interfaz.js";

export function iniciarFormulario() {
  const formulario = document.querySelector("#form-incidencia");

  // RETO A — Completa estos pasos:
  // 1. Escucha el evento "submit" del formulario con addEventListener().
  // 2. Usa evento.preventDefault() para impedir la recarga de la página.
  // 3. Lee el título y la prioridad con new FormData(formulario).
  // 4. Comprueba que el título, sin espacios en los extremos, tenga >= 3 caracteres.
  // 5. Llama a crearIncidencia({ titulo, prioridad }).
  // 6. Si se ha creado, llama a renderizar() y formulario.reset().
  // 7. Usa mostrarMensaje() para informar del resultado.

  // PISTA: formulario.addEventListener("submit", evento => { ... });
  // PISTA: const datos = new FormData(formulario);
  // PISTA: datos.get("titulo") y datos.get("prioridad")

  // Mientras esta función esté incompleta, el formulario no añade tarjetas.
  
  if (!formulario) return;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const datos = new FormData(formulario);
    const titulo = String(datos.get("titulo") ?? "").trim();
    const prioridad = String(datos.get("prioridad") ?? "media");

    if (titulo.length < 3) {
      mostrarMensaje("El título debe tener al menos 3 caracteres.");
      return;
    }

    const creada = crearIncidencia({ titulo, prioridad });
    if (creada !== false && creada !== null) {
      renderizar();
      formulario.reset();
      mostrarMensaje("Incidencia creada correctamente.");
    }
  });
  
  void formulario;
  void crearIncidencia;
  void renderizar;
  void mostrarMensaje;
}
