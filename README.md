# DevBoard — 2.º DAW · 2.ª evaluación

Aplicación de incidencias con **HTML, CSS y JavaScript (módulos ES)**. Trabajo en parejas o tríos, una funcionalidad por rama Git.

**IMPORTANTE: las tarjetas ya están implementadas.** Tu tarea consiste en programar cómo reacciona la página a los eventos, no en crear las tarjetas de cero.

## Abrir la aplicación

1. Abre esta carpeta con Visual Studio Code.
2. Si tienes la extensión **Live Server**, haz clic derecho en `index.html` → **Open with Live Server** (o pulsa **Go Live**).
3. Se abrirá la aplicación en el navegador (normalmente `http://127.0.0.1:5500`).

**No abras `index.html` haciendo doble clic**: al utilizar `type="module"`, los imports de JavaScript deben cargarse desde un servidor HTTP.

Alternativa si no tienes Live Server: desde esta carpeta ejecuta `python -m http.server 5500` y abre `http://localhost:5500/`. Si tu Python se llama `py`, usa `py -m http.server 5500`.

No hace falta instalar ninguna dependencia con npm. Node.js solo se usa para la prueba opcional `npm test`.

## ¿Qué archivos se pueden modificar?

| Archivo | Estado | Responsable |
|---|---|---|
| `index.html`, `styles.css` | Completos | No modificar al principio |
| `js/estado.js` | Lógica de datos completa | Base resuelta |
| `js/interfaz.js` | Tarjetas y renderizado completos | Base resuelta |
| `js/main.js` | Conexiones entre módulos completas | Base resuelta |
| `js/formulario.js` | Incompleto | Rol A |
| `js/acciones.js` | Incompleto | Rol B |
| `js/filtros.js` | Incompleto (opcional parejas) | Rol C |

## Trabajo en equipo y Git

1. Cread **un repositorio por equipo**, a partir de la plantilla del profesor (preferiblemente usando **Use this template**).
2. El propietario del repositorio invita al resto como colaboradores con permisos de escritura.
3. Cada miembro clona el repositorio en **su propio ordenador**.
4. Cada miembro crea una rama (`feat/formulario`, `feat/acciones` o `feat/filtros`).
5. Cada uno modifica únicamente su archivo de rol y realiza al menos un commit significativo.
6. Subid las ramas y abrid pull requests. Otro integrante revisa y fusiona cada cambio en `main`.
7. Los demás ejecutan `git pull` para incorporar los cambios integrados.

No es obligatorio usar comandos para todo: VS Code y GitHub permiten hacer parte del trabajo gráficamente. En `INSTRUCCIONES_ALUMNADO.md` tienes ejemplos de comandos.

## ¿Por qué Git aquí?

El historial de ramas, commits, pull requests y revisiones será **evidencia del proceso de trabajo**. No basta con subir un ZIP final.

## Qué entregar

Enlace al repositorio del equipo, con `main` integrada y un `README` breve indicando qué hizo cada persona, qué pruebas realizó y qué quedó pendiente. No incluyáis datos personales en un repositorio público.

**Lee `INSTRUCCIONES_ALUMNADO.md` antes de empezar.**
