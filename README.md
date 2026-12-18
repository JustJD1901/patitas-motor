# Patitas v1.0 · Turnos e historiales clínicos

Motor de consola en JavaScript para simular la recepción de una clínica veterinaria. Usa los datos de la rúbrica de Algoritmia 2. Necesita Node.js.

## Ejecutar

```sh
node demo.js
node pruebas/todo.js
```

La demo muestra el catálogo, la mañana de atención con prioridad, una corrección con deshacer y rehacer, los historiales finales y un ejemplo de búsqueda y precio de paquete. La prueba reporta OK o FALLA por caso.

`node src/reporte.js` conserva el reporte de historiales del Día 1. `node src/simulacion.js` ejecuta la mañana del Día 2. `node pruebas/recursion.js` compara las versiones y muestra qué sucede con 100.000 nodos.

## Estructuras y complejidad

| Estructura | Uso | Operaciones |
|---|---|---|
| Nodo | Guarda el dato y el enlace siguiente | Crear y consultar enlace O(1) |
| Lista enlazada | Guarda el historial de cada mascota | Insertar en extremos y consultar tamaño O(1). Recorrer, buscar, insertar después de una condición y eliminar O(n) en el peor caso |
| Cola enlazada | Orden FIFO en cada grupo de turnos | Encolar, desencolar, consultar frente, tamaño y vacío O(1) |
| Pila enlazada | Guarda acciones para deshacer y rehacer | Apilar, desapilar, consultar tope, tamaño y vacío O(1) |
| Map de historiales | Accede a la lista de una mascota por su nombre | Consultar y guardar O(1) promedio en el modelo de tabla hash |
| Catálogo anidado | Clasifica categorías, subcategorías y servicios | Búsqueda, precio y rango O(c + s) en el peor caso, con c categorías y s servicios. Pila de llamadas O(h), donde h es la profundidad |

La recepción mantiene dos colas y selecciona el siguiente turno en O(1). El editor registra acciones en pilas en O(1). Las correcciones que ubican una atención dentro de su lista pueden tomar O(n).

## Archivos

- `src/estructuras/` reúne Nodo, ListaEnlazada, Cola y Pila.
- `src/dominio/` reúne RegistroClinico, Recepcion, Editor y el catálogo.
- `src/datos.js` y `src/turnos.js` contienen los datos de Moodle.
- `src/reporte.js` y `src/simulacion.js` integran la salida por consola.
- `demo.js` es la demostración final, y `pruebas/` agrupa las verificaciones.
- [Bitácora](bitacora.md) contiene diagramas, trazas, mediciones y el cierre de los doce MiniRetos.

Los costos, tutores, fechas completas y veterinarios ausentes en los turnos se dejan pendientes.
