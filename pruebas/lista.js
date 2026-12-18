const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function comprobar(lista, esperado) {
    assert.deepEqual(lista.aArreglo(), esperado);
    assert.equal(lista.obtenerTamanio(), esperado.length);
    assert.equal(lista.tamanio, esperado.length);
    assert.equal(lista.estaVacia(), esperado.length === 0);
    if (esperado.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
        return;
    }
    assert.equal(lista.cabeza.dato, esperado[0]);
    assert.equal(lista.cola.dato, esperado[esperado.length - 1]);
    assert.equal(lista.cola.siguiente, null);
    if (esperado.length === 1) assert.equal(lista.cabeza, lista.cola);
}

const porFinal = new ListaEnlazada();
comprobar(porFinal, []);
porFinal.agregarAlFinal("A");
comprobar(porFinal, ["A"]);
porFinal.agregarAlFinal("B");
comprobar(porFinal, ["A", "B"]);
porFinal.agregarAlFinal("C");
comprobar(porFinal, ["A", "B", "C"]);

const porInicio = new ListaEnlazada();
porInicio.agregarAlInicio("A");
comprobar(porInicio, ["A"]);
porInicio.agregarAlInicio("B");
comprobar(porInicio, ["B", "A"]);
porInicio.agregarAlInicio("C");
comprobar(porInicio, ["C", "B", "A"]);

console.log("OK: seis inserciones, orden, cabeza, cola y tamaño.");

const casos = new ListaEnlazada();
const es = valor => dato => dato === valor;

assert.equal(casos.eliminar(es("A")), null);
comprobar(casos, []);
casos.agregarAlFinal("A");
assert.equal(casos.eliminar(es("A")), "A");
comprobar(casos, []);

for (const dato of ["A", "B", "C", "D"]) casos.agregarAlFinal(dato);
assert.equal(casos.eliminar(es("A")), "A");
comprobar(casos, ["B", "C", "D"]);
assert.equal(casos.eliminar(es("D")), "D");
comprobar(casos, ["B", "C"]);
assert.equal(casos.eliminar(es("Z")), null);
comprobar(casos, ["B", "C"]);
assert.equal(casos.insertarDespuesDe(es("C"), "D"), true);
comprobar(casos, ["B", "C", "D"]);

assert.equal(casos.buscar(es("C")), "C");
assert.equal(casos.buscar(es("Z")), null);
assert.equal(casos.insertarDespuesDe(es("B"), "X"), true);
comprobar(casos, ["B", "X", "C", "D"]);
assert.equal(casos.eliminar(es("X")), "X");
comprobar(casos, ["B", "C", "D"]);
assert.equal(casos.insertarDespuesDe(es("Z"), "Y"), false);
comprobar(casos, ["B", "C", "D"]);
console.log("OK: búsqueda, inserción intermedia y casos borde de eliminación.");
