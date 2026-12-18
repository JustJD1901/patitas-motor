const assert = require("node:assert/strict");
const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const datos = require("../src/datos");
const [A, B, C] = datos.slice(0, 3).map(([, atencion]) => atencion);

const pila = new Pila();
pila.apilar(A);
pila.apilar(B);
assert.equal(pila.verTope(), B);
assert.equal(pila.tamanio(), 2);
assert.equal(pila.desapilar(), B);
assert.equal(pila.desapilar(), A);
assert.equal(pila.desapilar(), null);

const registro = new RegistroClinico();
const editor = new Editor(registro);
assert.equal(editor.deshacer(), false);
assert.equal(editor.rehacer(), false);
const pasos = [
    [() => editor.agregar("Lola", A), [A], 1, 0],
    [() => editor.agregar("Lola", B), [A, B], 2, 0],
    [() => editor.eliminar("Lola", a => a === A), [B], 3, 0],
    [() => editor.deshacer(), [A, B], 2, 1],
    [() => editor.deshacer(), [A], 1, 2],
    [() => editor.rehacer(), [A, B], 2, 1],
    [() => editor.agregar("Lola", C), [A, B, C], 3, 0],
    [() => assert.equal(editor.rehacer(), false), [A, B, C], 3, 0]
];
for (const [accion, historial, deshacer, rehacer] of pasos) {
    accion();
    assert.deepEqual(registro.historialDe("Lola").aArreglo(), historial);
    assert.equal(editor.pilaDeshacer.tamanio(), deshacer);
    assert.equal(editor.pilaRehacer.tamanio(), rehacer);
}
editor.agregar("Toby", A);
assert.equal(editor.deshacer(), true);
assert.equal(registro.historialDe("Toby"), null);
assert.equal(editor.rehacer(), true);
assert.deepEqual(registro.historialDe("Toby").aArreglo(), [A]);
console.log("OK: LIFO, ocho pasos, historial exacto y restauración de un historial nuevo.");
