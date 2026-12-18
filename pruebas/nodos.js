const Nodo = require("../src/estructuras/Nodo");

const primero = new Nodo({ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
const segundo = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const tercero = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

primero.siguiente = segundo;
segundo.siguiente = tercero;
const cabeza = primero;

let actual = cabeza;
while (actual !== null) {
    console.log(actual.dato);
    actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log("Costo total: $" + total.toLocaleString("es-CO"));

console.log("\nPrueba con el primer enlace cortado:");
cabeza.siguiente = null;
actual = cabeza;
while (actual !== null) {
    console.log(actual.dato.motivo);
    actual = actual.siguiente;
}
cabeza.siguiente = segundo;