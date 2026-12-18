const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { cargarRegistro } = require("../src/reporte");

for (const [mascota, historial] of cargarRegistro().historiales) {
    let costo = 0;
    let cantidad = 0;
    historial.recorrer(a => {
        cantidad++;
        costo += a.costo;
    });
    const esVacuna = a => a.motivo.startsWith("Vacunación");
    assert.equal(historial.tamanioRecursivo(), cantidad);
    assert.equal(historial.costoTotalRecursivo(), costo);
    assert.equal(historial.buscarRecursivo(esVacuna), historial.buscar(esVacuna));
    const inverso = [];
    historial.imprimirAlReves(a => inverso.push(a));
    assert.deepEqual(inverso, historial.aArreglo().reverse());
    console.log("OK: versiones iterativas y recursivas de " + mascota);
}

const sinDatos = new ListaEnlazada();
assert.equal(sinDatos.tamanioRecursivo(), 0);
assert.equal(sinDatos.costoTotalRecursivo(), 0);
assert.equal(sinDatos.buscarRecursivo(() => true), null);
sinDatos.imprimirAlReves(() => assert.fail("Una lista vacía no tiene nodos"));

const grande = new ListaEnlazada();
const muestra = cargarRegistro().historialDe("Lola").cabeza.dato;
for (let i = 0; i < 100000; i++) grande.agregarAlFinal({ ...muestra });
assert.equal(grande.obtenerTamanio(), 100000);
try {
    const resultado = grande.tamanioRecursivo();
    assert.equal(resultado, 100000);
    console.log("La configuración actual permitió " + resultado + " llamadas.");
} catch (error) {
    if (!(error instanceof RangeError)) throw error;
    console.log(`${error.name}: ${error.message}`);
}
