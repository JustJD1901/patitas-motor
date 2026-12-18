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