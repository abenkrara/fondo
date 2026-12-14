// BASE RESUELTA. No hay que programar las tarjetas; están terminadas.
// Esta función vuelve a dibujar el tablero a partir del estado actual.
import { obtenerIncidencias } from "./estado.js";
import { filtrarIncidencias } from "./filtros.js";

const lista = document.querySelector("#lista-incidencias");
const total = document.querySelector("#total");
const pendientes = document.querySelector("#pendientes");
const resueltas = document.querySelector("#resueltas");
const visibles = document.querySelector("#visibles");
const mensaje = document.querySelector("#mensaje");

export function mostrarMensaje(texto) {
  mensaje.textContent = texto;
}

function crearTarjeta(incidencia) {
  const tarjeta = document.createElement("article");
  tarjeta.className = `incidencia${incidencia.resuelta ? " resuelta" : ""}`;

  const arriba = document.createElement("div");
  arriba.className = "incidencia-top";
  const titulo = document.createElement("h3");
  titulo.className = "incidencia-titulo";
  titulo.textContent = incidencia.titulo; // No interpreta HTML introducido por el usuario.
  const prioridad = document.createElement("span");
  prioridad.className = `insignia prioridad-${incidencia.prioridad}`;
  prioridad.textContent = incidencia.prioridad;
  arriba.append(titulo, prioridad);

  const pie = document.createElement("div");
  pie.className = "incidencia-pie";
  const estado = document.createElement("span");
  estado.className = "estado";
  estado.textContent = incidencia.resuelta ? "● Resuelta" : "○ Pendiente";

  const acciones = document.createElement("div");
  acciones.className = "acciones";
  const alternar = document.createElement("button");
  alternar.type = "button";
  alternar.className = "boton boton-secundario";
  alternar.dataset.accion = "alternar";
  alternar.dataset.id = String(incidencia.id);
  alternar.textContent = incidencia.resuelta ? "Reabrir" : "Resolver";

  const eliminar = document.createElement("button");
  eliminar.type = "button";
  eliminar.className = "boton boton-peligro";
  eliminar.dataset.accion = "eliminar";
  eliminar.dataset.id = String(incidencia.id);
  eliminar.textContent = "Eliminar";

  acciones.append(alternar, eliminar);
  pie.append(estado, acciones);
  tarjeta.append(arriba, pie);
  return tarjeta;
}

export function renderizar() {
  const todas = obtenerIncidencias();
  const mostradas = filtrarIncidencias(todas);
  total.textContent = String(todas.length);
  pendientes.textContent = String(todas.filter(i => !i.resuelta).length);
  resueltas.textContent = String(todas.filter(i => i.resuelta).length);
  visibles.textContent = String(mostradas.length);
  lista.replaceChildren();

  if (mostradas.length === 0) {
    const vacio = document.createElement("p");
    vacio.className = "vacio";
    vacio.textContent = "No hay incidencias que mostrar.";
    lista.append(vacio);
    return;
  }
  mostradas.forEach(incidencia => lista.append(crearTarjeta(incidencia)));
}
