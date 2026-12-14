# DevBoard — Gestión de incidencias (2.º DAW)

Aplicación web de gestión de incidencias desarrollada con **HTML, CSS y JavaScript (módulos ES)** mediante trabajo colaborativo en Git y GitHub (ramas por funcionalidad, Pull Requests y revisión cruzada).

## Reparto de tareas y flujo Git

| Integrante | Rol | Rama | Archivo editado | Funcionalidad |
| :--- | :--- | :--- | :--- | :--- |
| Ayub (`@abenkrara`) | Rol A | `feat/formulario` | `js/formulario.js` | Gestión del envío del formulario, validación de título (mínimo 3 caracteres sin contar espacios en los extremos), alta de incidencias y actualización de interfaz/mensajes. |
| David (`@davidgimenoqflipas`) | Rol B | `feat/acciones` | `js/acciones.js` | Delegación de eventos en `#lista-incidencias` para alternar estado (resolver/reabrir) y eliminar incidencias, incluyendo tarjetas creadas dinámicamente. |
| Marc (`@marccsimarro44`) | Rol C | `feat/filtros` | `js/filtros.js` | Filtrado de incidencias en tiempo real por texto de búsqueda (sin distinguir mayúsculas/minúsculas) y por estado (`todas`, `pendientes`, `resueltas`). |

Cada integrante trabajó en su propia rama, abrió una Pull Request hacia `main` y otro compañero revisó y fusionó los cambios. Tras integrar las ramas, se sincronizó `main` en local.

## Pruebas realizadas

- **Pruebas automáticas (`npm test` / `node --test`):** Ejecución del conjunto de pruebas del proyecto comprobando el estado inicial de 3 incidencias y el ciclo de crear, resolver y eliminar incidencias (`2/2` pruebas superadas).
- **Pruebas en navegador (Live Server):**
  - Verificación de las 3 incidencias iniciales y actualización correcta de los contadores.
  - Creación de incidencias válidas (por ejemplo, «Error al guardar» con prioridad alta) y comprobación de que títulos vacíos o con solo espacios no se añaden.
  - Uso de los botones de resolver/reabrir y eliminar sobre tarjetas existentes y nuevas.
  - Comprobación de búsqueda por texto (como «menú») y cambio entre estados en los filtros.

## Dificultades y tareas pendientes

- **Dificultades encontradas:** Al subir la rama `feat/formulario` se produjo el bloqueo `GH007` de GitHub por privacidad de correo electrónico, resuelto configurando la dirección `noreply` de GitHub y actualizando el autor del commit. En PowerShell también fue necesario sortear la política de ejecución de scripts `.ps1` para ejecutar `npm test`.
- **Pendiente / Mejoras opcionales:** Quedan pendientes mejoras extra propuestas en el enunciado, como persistencia en `localStorage`, mensajes de error aún más detallados o funciones de ordenación.