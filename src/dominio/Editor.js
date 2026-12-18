const Pila = require("../estructuras/Pila");

function quitarEn(historial, indice) {
    let posicion = 0;
    return historial.eliminar(() => posicion++ === indice);
}

function insertarEn(historial, indice, dato) {
    if (indice === 0) {
        historial.agregarAlInicio(dato);
        return;
    }
    let posicion = 0;
    historial.insertarDespuesDe(() => posicion++ === indice - 1, dato);
}

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    guardar(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const anterior = this.registro.historialDe(mascota);
        const indice = anterior === null ? 0 : anterior.obtenerTamanio();
        this.registro.registrarAtencion(mascota, atencion);
        const historial = this.registro.historialDe(mascota);
        this.guardar({
            tipo: "agregar", atencion,
            revertir: () => {
                quitarEn(historial, indice);
                if (anterior === null) this.registro.historiales.delete(mascota);
            },
            aplicar: () => {
                if (anterior === null) this.registro.historiales.set(mascota, historial);
                insertarEn(historial, indice, atencion);
            }
        });
        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.historialDe(mascota);
        if (historial === null) return null;
        let indice = -1;
        const atencion = historial.eliminar(dato => {
            indice++;
            return condicion(dato);
        });
        if (atencion === null) return null;

        this.guardar({
            tipo: "eliminar", atencion,
            revertir: () => insertarEn(historial, indice, atencion),
            aplicar: () => quitarEn(historial, indice)
        });
        return atencion;
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) return false;
        accion.revertir();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) return false;
        accion.aplicar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }
}

module.exports = Editor;
