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
