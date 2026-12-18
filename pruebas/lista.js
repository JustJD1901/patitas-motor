const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");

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
