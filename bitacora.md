# Bitácora · Patitas

## 1. La consulta cero

Cada nodo guarda una atención en `dato` y el enlace al próximo nodo en `siguiente`. La cabeza apunta a la vacunación de Lola.

```mermaid
flowchart LR
    H["cabeza"] --> A["Vacunación anual · 02/02"]
    A --> B["Control de peso · 15/03"]
    B --> C["Limpieza dental · 20/05"]
    C --> N["null"]
```

Se recorrieron las tres atenciones en orden. El segundo recorrido sumó 85.000 + 40.000 + 150.000 = **275.000 pesos**.

Al asignar `cabeza.siguiente = null`, el recorrido solo mostró la vacunación. El segundo nodo y el tercero seguían enlazados entre sí, pero quedaron fuera del recorrido que empieza en `cabeza`. La prueba restauró el enlace al terminar.

## 2. El historial clínico como lista enlazada

### Diagramas de referencias antes de programar

Cada cadena se lee desde `cabeza`. La última letra es el nodo que debe señalar `cola`. N representa el nodo que se agrega.

| Operación | Antes | Después | Cambio de referencias |
|---|---|---|---|
| Al final, sin nodos | null | N → null | Cabeza y cola apuntan a N. |
| Al final, un nodo | A → null | A → N → null | A enlaza a N y cola pasa a N. |
| Al final, varios nodos | A → B → null | A → B → N → null | B enlaza a N y cola pasa a N. |
| Al inicio, sin nodos | null | N → null | Cabeza y cola apuntan a N. |
| Al inicio, un nodo | A → null | N → A → null | N enlaza a A. Cabeza pasa a N y cola sigue en A. |
| Al inicio, varios nodos | A → B → null | N → A → B → null | N enlaza a A. Cabeza pasa a N y cola sigue en B. |

| Método | Tiempo | Espacio adicional |
|---|---|---|
| `agregarAlFinal`, `agregarAlInicio` | O(1) | O(1) |
| `recorrer` | O(n), sin incluir lo que haga el callback | O(1) |
| `aArreglo` | O(n) | O(n) por el arreglo de salida |
| `estaVacia`, `obtenerTamanio` | O(1) | O(1) |

El tamaño aumenta en uno por inserción. Las seis pruebas comprobaron el orden y que la cola termina en `null`.

## 3. Corregir el historial sin romper la cadena

### Diagramas antes de eliminar

| Caso desde A → B → C → null | Cambio | Resultado |
|---|---|---|
| Eliminar cabeza A | La cabeza pasa a B. | B → C → null |
| Eliminar el nodo intermedio B | A enlaza directamente a C. | A → C → null |
| Eliminar cola C | B enlaza a null y pasa a ser la cola. | A → B → null |

Al eliminar el único nodo, cabeza y cola vuelven a `null` y el tamaño queda en cero. Cuando la condición no coincide, la lista queda intacta. Las pruebas verificaron estos dos casos, eliminar en vacío, eliminar cabeza y cola, e insertar tras la cola. También comprobaron búsqueda e inserción y eliminación en el medio.

| Operación | Tiempo en el peor caso | Espacio adicional |
|---|---|---|
| Buscar | O(n) | O(1) |
| Insertar después | O(n) | O(1) |
| Eliminar | O(n) | O(1) |

La cola permite acceder al último nodo directamente. Para retirarlo hay que encontrar al penúltimo, ya que cada nodo solo conoce a su siguiente. Cambiar el enlace después de encontrarlo cuesta O(1).

## 4. Patitas v0.1 · Historiales completos

Se cargaron las ocho atenciones de Moodle en orden cronológico por mascota. Al recorrer cada lista se sumó el costo y se guardó la última fecha de vacunación encontrada. `buscar` recuperó el registro de vacunación con esa fecha.

| Mascota | Atenciones | Costo total | Última vacunación |
|---|---:|---:|---|
| Lola | 3 | $275.000 | 02/02 |
| Toby | 3 | $265.000 | 05/04 |
| Mía | 2 | $280.000 | Sin registro |

El control posquirúrgico de Mía cuenta como una atención y suma cero pesos.

| Operación | Lista enlazada con cabeza y cola | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado con `push` |
| Agregar al inicio | O(1) | O(n) con `unshift` |
| Acceder a la atención k | O(k), hasta O(n) | O(1) por índice |
| Buscar por condición | O(n) | O(n) |
| Eliminar la primera | O(1), actualizando la cabeza | O(n) con `shift` |

El `Map` asocia cada nombre con su historial. Agregar una atención a un historial usa la referencia a su cola.

## 5. La sala de espera

La cola sale en el mismo orden en que llegan los turnos. La traza conceptual de Moodle queda así:

| Paso | Frente | Orden desde el frente | Final |
|---|---|---|---|
| Encolar Lola | Lola | Lola | Lola |
| Encolar Toby | Lola | Lola → Toby | Toby |
| Encolar Mía | Lola | Lola → Toby → Mía | Mía |
| Desencolar | Toby | Toby → Mía | Mía |

En la prueba automática usé cinco turnos de la tabla de Moodle. Los tutores no aparecen en la tabla y se guardan como `null`. Los cinco salieron en orden. Al retirar el último, `frente` y `final` quedaron en `null`.

### Medición con 100.000 turnos sintéticos

Los turnos se copiaron antes del cronómetro. Estos son los tiempos de una ejecución en Node.js v26.13.0.

| Estructura | Encolar | Desencolar |
|---|---:|---:|
| Cola enlazada | 48,958 ms | 7,624 ms |
| Arreglo | 49,066 ms con `push` | 2.551,000 ms con `shift` |

En la cola, encolar, desencolar, consultar el frente y consultar el tamaño son O(1). En el arreglo, `push` es O(1) amortizado y `shift` cuesta O(n) por extracción en el modelo de arreglo que desplaza posiciones. Vaciar la cola enlazada cuesta O(n). Repetir `shift` hasta vaciar el arreglo puede costar O(n²). La medición es de una corrida y puede variar.

## 6. Urgencias primero

### Cálculo manual antes de programar

Cada consulta dura 20 minutos. Al quedar libre el consultorio, entran en la cola todos los turnos que ya llegaron, incluidos los de esa misma hora. Se elige una urgencia antes de una consulta general y se conserva el orden de llegada dentro de cada grupo.

| Orden | Mascota | Tipo | Llegada | Inicio | Espera (min) |
|---:|---|---|---|---|---:|
| 1 | Toby | General | 08:00 | 08:00 | 0 |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 |
| 5 | Max | General | 08:05 | 09:20 | 75 |
| 6 | Simón | General | 08:20 | 09:40 | 80 |
| 7 | Nala | General | 08:40 | 10:00 | 80 |

Urgencias: 25 / 3 = **8,33 min**. Generales: 235 / 4 = **58,75 min**.

La prueba comparó el orden, los inicios, las esperas y los dos promedios. El programa coincidió con el cálculo. Si la sala queda vacía, el reloj salta a la siguiente llegada. Encolar y llamar al siguiente cuestan O(1). La simulación ordena las llegadas para aceptar un arreglo desordenado y luego procesa cada turno una vez. El tiempo total es O(n log n) en el peor caso y el espacio es O(n).

## 7. Deshacer y rehacer

Construí la pila con nodos porque sus operaciones cambian solo el tope o consultan el contador. Apilar, desapilar, ver el tope, consultar el tamaño y saber si está vacía cuestan O(1). La pila usa O(n) en total para n acciones.

En la siguiente tabla las pilas se leen de izquierda a derecha, de la base al tope. + significa agregar y − eliminar. A, B y C representan las tres atenciones de Lola que ya venían en Moodle.

| Paso | Historial | Deshacer | Rehacer |
|---|---|---|---|
| Agregar A | A | +A | Vacía |
| Agregar B | A, B | +A, +B | Vacía |
| Eliminar A | B | +A, +B, −A | Vacía |
| Deshacer | A, B | +A, +B | −A |
| Deshacer | A | +A | −A, +B |
| Rehacer | A, B | +A, +B | −A |
| Agregar C | A, B, C | +A, +B, +C | Vacía |
| Rehacer | A, B, C | +A, +B, +C | Vacía |

El editor guarda la posición original de la atención eliminada. Así puede reinsertarla en el mismo lugar. Las pilas se actualizan en O(1). Eliminar, deshacer y rehacer pueden costar O(n) cuando necesitan recorrer el historial. La prueba verificó el contenido y el tamaño de ambas pilas en los ocho pasos.

## 8. Patitas v0.2 · Recepción completa

Al finalizar cada consulta, el editor registra la atención en el historial correspondiente. Para simular el error, el primer turno se registró temporalmente en Lola. Se deshizo, se rehízo para demostrar ambas pilas, se deshizo de nuevo y se registró en Toby. Al final, Lola conservó sus tres atenciones del Día 1. Las siete atenciones de la mañana quedaron una sola vez en los historiales correctos.

Moodle da hora, mascota, tipo y motivo. La fecha exacta, el veterinario, el tutor y el costo se tratan como datos ausentes. El reporte distingue el subtotal conocido de los costos pendientes.

| Estructura | Principio | Uso en Patitas | Costos principales |
|---|---|---|---|
| Lista enlazada | Secuencial | Historial por mascota | Insertar en extremos O(1), buscar y eliminar por condición O(n) |
| Cola enlazada | FIFO | Orden de llegada en cada tipo de turno | Encolar, desencolar y consultar frente O(1) |
| Pila enlazada | LIFO | Acciones para deshacer y rehacer | Apilar, desapilar y consultar tope O(1) |
| Map | Clave y valor | Asociar mascota con historial | Consulta e inserción O(1) promedio en el modelo de tabla hash |

Se comprobó el orden de atención, los dos promedios y el aviso **No hay turnos en espera** al llamar sobre una sala vacía.

## 9. El catálogo de servicios anidado

### Diseño antes de programar

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios` | Sin hijas, cuenta los servicios propios. | Llama a la función con cada hija. | Suma los conteos al total propio. |
| `listarCatalogo` | Sin hijas, imprime la categoría y sus servicios. | Llama a cada hija con un nivel más. | Escribe cada rama con su sangría. |
| `profundidad` | Una categoría sin hijas tiene profundidad 1. | Calcula la profundidad de cada hija. | Toma la mayor y suma 1. |

### Traza de la pila con Cirugías

1. Entra `contarServicios(Cirugías)` con total 0.
2. Entra `contarServicios(Esterilización)`. Sin hijas, devuelve 2. Cirugías pasa a 2.
3. Entra `contarServicios(Limpieza dental)`. Sin hijas, devuelve 1. Cirugías pasa a 3.
4. Sale `contarServicios(Cirugías)` y devuelve **3**.

El catálogo original tiene 9 servicios y 3 niveles con la raíz incluida. Para probar la generalidad usé una copia del catálogo y añadí una rama de ejemplo llamada Oftalmología. Reutilicé en ella un servicio y un precio del catálogo oficial. La copia dio 10 servicios y 4 niveles, con la sangría del cuarto nivel comprobada.

## 10. Buscar en profundidad

| Prueba | Resultado |
|---|---|
| Buscar Rabia en una rama superficial | 45.000 pesos |
| Buscar Gata en una rama profunda | 280.000 pesos |
| Ruta de Gata | Patitas → Cirugías → Esterilización → Gata |
| Buscar Peluquería y su ruta | `null` en ambos casos |
| Rango inclusivo de 80.000 a 150.000 | Consulta a domicilio, Dermatología, Cardiología, Con anestesia y Triple felina |
| Paquete de Cirugías | **702.000 pesos** |
| Categoría vacía | Paquete de 0 pesos |

Al buscar se devuelve el resultado de inmediato. Para armar la ruta se agrega cada categoría al entrar y se quita al retroceder de una rama sin coincidencia.

### Error del descuento repetido

Esterilización suma 630.000 y Limpieza dental suma 150.000. El paquete incluye 780.000 pesos, y aplicar una sola vez el 10 % da **702.000**. Si se aplicara también a cada hija, darían 567.000 y 135.000. Aplicar otra vez el 10 % a esos 702.000 dejaría **631.800 pesos**, es decir, 70.200 menos de lo correcto. El código separa la suma recursiva del descuento.

## 11. El historial de forma recursiva

El nodo `null` termina el recorrido. Para imprimir al revés, cada llamada espera hasta que su siguiente termine. Al regresar, la llamada imprime el dato del nodo que guardaba. Por eso el último nodo sale primero.

| Operación | Iterativa, tiempo / espacio | Recursiva, tiempo / espacio | Elección para el motor |
|---|---|---|---|
| Tamaño | O(n) / O(1) si se recuentan nodos, O(1) / O(1) con el contador guardado | O(n) / O(n) | Mantener el contador para consultas de tamaño. |
| Sumar costos conocidos | O(n) / O(1) | O(n) / O(n) | Recorrer con acumulador para que el historial pueda crecer. |
| Buscar | O(n) / O(1) en el peor caso | O(n) / O(n) en el peor caso | Usar la búsqueda iterativa. |
| Imprimir al revés | O(n) / O(n) guardando nodos o datos antes de imprimir | O(n) / O(n) por las llamadas | Mostrar la recursiva como demostración en listas pequeñas. Para listas grandes, usar memoria explícita. |

Con Lola, Toby y Mía coincidieron el tamaño, el costo, la búsqueda y el reverso. Con 100.000 nodos sintéticos, `obtenerTamanio()` devolvió 100.000 y Node.js v26.13.0 informó **RangeError: Maximum call stack size exceeded** en `tamanioRecursivo()`. El mensaje indica que se agotó el espacio de la pila de llamadas.

## 12. Patitas v1.0 · Lanzamiento

La demostración reúne catálogo, turnos, corrección, historiales y facturación. `node pruebas/todo.js` comprueba casos normales y casos borde. La prueba final mostró nueve resultados OK y `node demo.js` ejecutó las cinco secciones.

| Reto | Qué construí | Estructura o estrategia |
|---:|---|---|
| 1 | Historial manual de Lola | Nodos con referencia al siguiente. |
| 2 | Inserciones y recorrido | Cabeza y cola para insertar en O(1). |
| 3 | Corrección de historiales | Referencias anterior y actual para reconectar la lista. |
| 4 | Patitas v0.1 | Map de historiales y reportes por recorrido. |
| 5 | Turnos de llegada | Cola enlazada FIFO. |
| 6 | Prioridad y tiempos | Dos colas y avance del reloj por eventos. |
| 7 | Deshacer y rehacer | Dos pilas LIFO con acciones reversibles. |
| 8 | Patitas v0.2 | Integración de recepción, editor e historiales. |
| 9 | Catálogo jerárquico | Recursión por subcategorías. |
| 10 | Rutas y paquetes | Búsqueda en profundidad y suma antes del descuento. |
| 11 | Historial recursivo | Caso base en null y medición del límite de la pila. |
| 12 | Patitas v1.0 | Organización por módulos, demostración y pruebas finales. |
