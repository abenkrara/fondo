# ACTIVIDAD 1 · DEVBOARD — DEL DOM BÁSICO A LAS INTERFACES INTERACTIVAS

**Módulo:** Desarrollo Web en Entorno Cliente · 2.º DAW · 2.ª evaluación  
**Modalidad:** parejas o tríos · repositorio Git por equipo  
**Duración:** primera sesión de 3 horas; entrega completa en la fecha que indique el profesor.

## Situación de partida

Sois un equipo que desarrolla una pequeña herramienta para registrar y resolver incidencias de un proyecto web. Ya tenéis una interfaz visual y tres tarjetas de ejemplo. Sin embargo, los controles de crear, resolver, eliminar y filtrar aún no funcionan.

**Vuestro reto es hacer que la interfaz responda a los eventos**, usando una funcionalidad por integrante y coordinándoos con Git.

## Antes de programar (15–20 min)

- Abre la base en el navegador a través de Live Server (no mediante doble clic).
- Comprueba que aparecen **3 tarjetas** y sus contadores.
- Abre F12 → Console y comprueba que no hay errores.
- Revisa `js/main.js`, `js/estado.js` y `js/interfaz.js` **solo para entender cómo se conectan**.
- Cada miembro crea su rama en el repositorio del equipo.

## Rol A — Formulario (`js/formulario.js`)

Completa `iniciarFormulario()` para que al enviar el formulario se cree una incidencia.

**Requisitos mínimos:**

1. Escuchar `submit` con `addEventListener`.
2. Evitar la recarga con `evento.preventDefault()`.
3. Leer título y prioridad con `new FormData(formulario)` y `.get()`.
4. Validar que el título tenga al menos 3 caracteres, sin contar espacios en los extremos.
5. Llamar a `crearIncidencia({ titulo, prioridad })`.
6. Actualizar con `renderizar()`, limpiar con `formulario.reset()` y mostrar un mensaje.

**Prueba:** introduce «Error al guardar» con prioridad alta; debe aparecer una cuarta tarjeta. Después intenta introducir solo espacios: no debe crearse nada.

## Rol B — Delegación de eventos (`js/acciones.js`)

Completa `iniciarAcciones()` para que los botones **Resolver/Reabrir** y **Eliminar** funcionen con **un solo listener en el contenedor**, no uno por tarjeta.

**Requisitos mínimos:**

1. Escuchar `click` en `#lista-incidencias`.
2. Usar `evento.target.closest('button[data-accion]')`.
3. Verificar que se ha encontrado un botón dentro de la lista.
4. Leer `boton.dataset.accion` y `Number(boton.dataset.id)`.
5. Llamar a `alternarResuelta(id)` o `eliminarIncidencia(id)`.
6. Llamar a `renderizar()` y actualizar el mensaje.

**Prueba:** resuelve la primera tarjeta, reábrela y elimina la segunda. Los contadores se deben actualizar. Comprueba también un botón creado por el rol A.

## Rol C — Filtros (`js/filtros.js`) · En tríos

Completa `filtrarIncidencias()` e `iniciarFiltros()`.

**Requisitos mínimos:**

1. Escuchar `input` en el campo de búsqueda.
2. Escuchar `change` en el selector de estado.
3. Guardar los valores en `busquedaActual` y `estadoActual`.
4. Usar `filter()` para mostrar solo los títulos que contienen el texto buscado (sin distinguir mayúsculas/minúsculas).
5. Aplicar el filtro por estado: `todas`, `pendientes`, `resueltas`.
6. Llamar a `renderizar()` al cambiar los filtros.

**Prueba:** busca «menú»; debe quedar visible la incidencia del menú. Selecciona «Resueltas» y comprueba que el listado cambia.

**Parejas:** A y B son obligatorios. El filtro puede quedar pendiente; **no impide que la aplicación funcione**.

## Trabajo con Git (obligatorio)

Cada equipo parte de un repositorio propio generado desde la plantilla del profesor. Un integrante invita a los demás como colaboradores y cada persona **clona su propia copia de trabajo**.

Ejemplo para A:

```bash
git clone URL_DEL_REPOSITORIO_DEL_EQUIPO
cd devboard-daw
git switch -c feat/formulario
# Programar y probar js/formulario.js
git add js/formulario.js
git commit -m "Implementa alta de incidencias desde formulario"
git push -u origin feat/formulario
```

B crea `feat/acciones`. C crea `feat/filtros`.

Desde la página del repositorio, abrid un **pull request** por rama. Antes de integrarlo, otro compañero debe revisar el cambio y comprobar cómo probarlo. Finalmente fusionad en `main` y actualizad los clones con `git switch main` + `git pull`.

**No hagáis todos los cambios directamente en `main`.** Si dos personas tocan un mismo archivo, habladlo antes de integrar.

## Evidencias de la actividad

- Repositorio de equipo con código y README.
- Ramas individuales y al menos un pull request por funcionalidad.
- Commits explicativos que permitan reconocer qué aportó cada miembro (la cantidad de commits no es la nota).
- Pruebas que demuestren las funcionalidades implementadas.

## Comprobación final

- [ ] La base muestra las tres incidencias originales.
- [ ] El formulario permite añadir una incidencia válida.
- [ ] Un título vacío o con solo espacios no se añade.
- [ ] Los botones Resolver/Reabrir y Eliminar funcionan, incluso en incidencias nuevas.
- [ ] Los contadores son correctos.
- [ ] En tríos: los filtros funcionan sin distinguir mayúsculas/minúsculas.
- [ ] Cada integrante ha trabajado en su rama y su pull request se ha revisado.
- [ ] El README indica pruebas, dificultades y reparto de tareas.

## Evaluación orientativa (10 puntos)

- Funcionalidades implementadas y correctas: **5 puntos**.
- Uso de eventos y DOM, con delegación y formularios: **2 puntos**.
- Trabajo colaborativo con Git (ramas, PR y evidencia): **2 puntos**.
- Pruebas y documentación: **1 punto**.

Las expectativas se adaptarán al tamaño del equipo: una pareja no pierde puntos por no realizar el rol C.

## Extra, si termináis

Mejorad la validación del formulario, añadid mensajes de error accesibles, diseñad una función de ordenación o estudiad cómo guardar el array con `localStorage`.
