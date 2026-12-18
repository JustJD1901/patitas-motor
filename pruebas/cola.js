const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola");
const turnos = require("../src/turnos");

const cola = new Cola();
const cinco = turnos.slice(0, 5);
for (const turno of cinco) cola.encolar(turno);
assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente(), cinco[0]);
for (const turno of cinco) assert.equal(cola.desencolar(), turno);
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.ok(cola.estaVacia());
cola.encolar(cinco[0]);
assert.equal(cola.desencolar(), cinco[0]);
console.log("OK: cinco turnos en FIFO, cola vacía y reutilización.");

const cantidad = 100000;
const carga = Array.from({ length: cantidad }, (_, i) => ({ ...cinco[i % cinco.length] }));
const enlazada = new Cola();
const arreglo = [];

console.time("Cola enlazada · encolar");
for (const turno of carga) enlazada.encolar(turno);
console.timeEnd("Cola enlazada · encolar");

console.time("Cola enlazada · desencolar");
for (let i = 0; i < cantidad; i++) enlazada.desencolar();
console.timeEnd("Cola enlazada · desencolar");

console.time("Arreglo · push");
for (const turno of carga) arreglo.push(turno);
console.timeEnd("Arreglo · push");

console.time("Arreglo · shift");
for (let i = 0; i < cantidad; i++) arreglo.shift();
console.timeEnd("Arreglo · shift");

assert.ok(enlazada.estaVacia());
assert.equal(arreglo.length, 0);
