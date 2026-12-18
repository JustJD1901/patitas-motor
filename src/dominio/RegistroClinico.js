const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    historialDe(mascota) {
        return this.historiales.get(mascota) ?? null;
    }

    registrarAtencion(mascota, atencion) {
        let historial = this.historialDe(mascota);
        if (historial === null) {
            historial = new ListaEnlazada();
            this.historiales.set(mascota, historial);
        }
        historial.agregarAlFinal(atencion);
    }
}

module.exports = RegistroClinico;
