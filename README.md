# Patitas v0.2 · Historiales y recepción

Proyecto de consola en JavaScript que organiza las atenciones de la clínica Patitas. Los datos del Día 1 vienen de Moodle y las fechas conservan el formato día/mes de la actividad.

## Ejecutar

Desde la raíz, con Node.js instalado:

```sh
node src/reporte.js
node pruebas/nodos.js
node pruebas/lista.js
```

El reporte muestra las atenciones de Lola, Toby y Mía en orden, sus costos totales y la última vacunación registrada.

## Estructuras

- `Nodo` guarda una atención y la referencia a la siguiente.
- `ListaEnlazada` conserva la cabeza, la cola y el tamaño para insertar, buscar, eliminar y recorrer atenciones.
- `RegistroClinico` usa un `Map` para asociar a cada mascota con su lista de atenciones.

Las trazas, casos borde y la comparación entre lista y arreglo están en [bitacora.md](bitacora.md).

## Simular la recepción · v0.2

```sh
node src/simulacion.js
node pruebas/simulacion.js
node pruebas/editor.js
```

La mañana del sábado usa una cola de urgencias y otra de consultas generales. Cada atención se registra en el historial que corresponde. La demostración incluye una corrección con deshacer y rehacer. La tabla de Moodle solo indica las horas, el tipo y el motivo de los turnos. Los costos ausentes se muestran como pendientes.
