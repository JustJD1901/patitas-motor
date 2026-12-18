const assert = require("node:assert/strict");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const { catalogo, contarServicios, rutaDeServicio, precioPaquete } = require("../src/dominio/catalogo");
const { ejecutarManana } = require("../src/simulacion");
const datos = require("../src/datos");
const turnos = require("../src/turnos");
const [Lola, vacuna] = datos[0];

function prueba(nombre, comprobar) {
    try {
        comprobar();
        console.log("OK", nombre);
    } catch (error) {
        console.error("FALLA", nombre, error.message);
        process.exitCode = 1;
    }
}

prueba("Nodo: enlace vacío y enlace asignado", () => {
    const nodo = new Nodo(vacuna);
    assert.equal(nodo.siguiente, null);
    nodo.siguiente = new Nodo(datos[1][1]);
    assert.equal(nodo.siguiente.dato, datos[1][1]);
});
prueba("Lista: insertar, buscar y eliminar el único nodo", () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal(vacuna);
    assert.equal(lista.buscar(a => a === vacuna), vacuna);
    assert.equal(lista.eliminar(() => true), vacuna);
    assert.equal(lista.cola, null);
    assert.equal(lista.tamanioRecursivo(), 0);
    assert.equal(lista.eliminar(() => true), null);
});
prueba("Cola: FIFO y vacío", () => {
    const cola = new Cola();
    cola.encolar(turnos[0]);
    cola.encolar(turnos[1]);
    assert.equal(cola.desencolar(), turnos[0]);
    assert.equal(cola.desencolar(), turnos[1]);
    assert.equal(cola.desencolar(), null);
    assert.equal(cola.final, null);
});
prueba("Pila: LIFO y vacío", () => {
    const pila = new Pila();
    pila.apilar(turnos[0]);
    pila.apilar(turnos[1]);
    assert.equal(pila.desapilar(), turnos[1]);
    assert.equal(pila.desapilar(), turnos[0]);
    assert.equal(pila.desapilar(), null);
});
prueba("Registro: historial ausente y registro de atención", () => {
    const registro = new RegistroClinico();
    assert.equal(registro.historialDe(Lola), null);
    registro.registrarAtencion(Lola, vacuna);
    assert.deepEqual(registro.historialDe(Lola).aArreglo(), [vacuna]);
});
prueba("Recepción: prioridad y sala vacía", () => {
    const recepcion = new Recepcion();
    recepcion.registrarLlegada(turnos[0]);
    recepcion.registrarLlegada(turnos[2]);
    assert.equal(recepcion.llamarSiguiente(), turnos[2]);
    assert.equal(recepcion.llamarSiguiente(), turnos[0]);
    assert.equal(recepcion.llamarSiguiente(), null);
});
prueba("Editor: deshacer, rehacer y descartar rehacer", () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    assert.equal(editor.deshacer(), false);
    editor.agregar(Lola, vacuna);
    assert.equal(editor.deshacer(), true);
    assert.equal(registro.historialDe(Lola), null);
    assert.equal(editor.rehacer(), true);
    assert.deepEqual(registro.historialDe(Lola).aArreglo(), [vacuna]);
    editor.deshacer();
    editor.agregar(Lola, datos[1][1]);
    assert.equal(editor.rehacer(), false);
});
prueba("Catálogo: cuenta, ruta, precio y nombre ausente", () => {
    assert.equal(contarServicios(catalogo), 9);
    assert.deepEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
    assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
    assert.equal(precioPaquete(catalogo.subcategorias.find(c => c.nombre === "Cirugías")), 702000);
});
prueba("Mañana completa: siete historiales correctos", () => {
    const manana = ejecutarManana();
    assert.equal(manana.atenciones.length, 7);
    for (const turno of manana.atenciones) {
        const historial = manana.registro.historialDe(turno.mascota);
        assert.equal(historial.aArreglo().filter(a => a.horaAtencion === turno.horaAtencion).length, 1);
    }
    assert.equal(manana.registro.historialDe(Lola).obtenerTamanio(), 3);
    assert.equal(manana.aviso, "No hay turnos en espera.");
});
