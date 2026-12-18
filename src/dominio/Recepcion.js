const Cola = require("../estructuras/Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        const cola = turno.tipo === "Urgencia" ? this.urgencias : this.generales;
        cola.encolar(turno);
    }

    llamarSiguiente() {
        return this.urgencias.desencolar() ?? this.generales.desencolar();
    }
}

module.exports = Recepcion;
