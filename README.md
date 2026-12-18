# Patitas v0.1 · Historiales clínicos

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
