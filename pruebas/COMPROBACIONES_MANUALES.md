# Plan de pruebas manuales — DevBoard

## Base (antes de programar)
- Aparecen tres incidencias.
- Contadores: 3 totales, 2 pendientes, 1 resuelta.
- No hay errores en la consola F12.

## Rol A
- Introducir «Revisar estilos», prioridad alta, y pulsar Añadir: aparece una nueva tarjeta, total 4.
- Introducir «  »: no se añade una tarjeta.
- Introducir « A »: no se añade una tarjeta.
- El formulario se limpia tras una entrada válida.

## Rol B
- Pulsar Resolver en una pendiente: pasa a resuelta y cambia el contador.
- Pulsar Reabrir en una resuelta: vuelve a pendiente.
- Pulsar Eliminar: desaparece del DOM y del contador.
- Repetir con una incidencia creada por el rol A, para comprobar que la delegación funciona en elementos dinámicos.

## Rol C (tríos)
- Buscar «MENÚ»: encuentra «Corregir el menú de navegación».
- Buscar algo inexistente: aparece mensaje de lista vacía.
- Filtrar pendientes y resueltas.
- Combinar búsqueda y filtro de estado.

## Git
- Verificar ramas y PR individuales.
- La versión de main incorpora cambios A/B (y C para tríos).
- Otro integrante probó y revisó cada PR.
