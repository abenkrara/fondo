// BASE RESUELTA: punto de entrada de la aplicación.
// ES modules: import permite conectar los archivos sin usar variables globales.
import { renderizar } from "./interfaz.js";
import { iniciarFormulario } from "./formulario.js";
import { iniciarAcciones } from "./acciones.js";
import { iniciarFiltros } from "./filtros.js";

renderizar();       // Las tarjetas se ven aunque falten los retos.
iniciarFormulario();
iniciarAcciones();
iniciarFiltros();
