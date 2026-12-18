const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nodo = new Nodo(dato);
        if (this.estaVacia()) {
            this.cabeza = nodo;
        } else {
            this.cola.siguiente = nodo;
        }
        this.cola = nodo;
        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nodo = new Nodo(dato);
        nodo.siguiente = this.cabeza;
        this.cabeza = nodo;
        if (this.estaVacia()) this.cola = nodo;
        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer(dato => datos.push(dato));
        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
