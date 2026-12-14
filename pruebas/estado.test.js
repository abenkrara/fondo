// Estas pruebas verifican la lógica que YA incluye la base. No son un reto.
import test from "node:test";
import assert from "node:assert/strict";
import { obtenerIncidencias, crearIncidencia, alternarResuelta, eliminarIncidencia } from "../js/estado.js";

test("la base empieza con 3 incidencias", () => {
  assert.equal(obtenerIncidencias().length, 3);
});
test("crear, resolver y eliminar una incidencia modifica el estado", () => {
  const nueva = crearIncidencia({ titulo: "Corregir cabecera", prioridad: "alta" });
  assert.ok(nueva);
  assert.equal(obtenerIncidencias().length, 4);
  assert.equal(alternarResuelta(nueva.id), true);
  assert.equal(obtenerIncidencias().find(i => i.id === nueva.id).resuelta, true);
  assert.equal(eliminarIncidencia(nueva.id), true);
  assert.equal(obtenerIncidencias().length, 3);
});
