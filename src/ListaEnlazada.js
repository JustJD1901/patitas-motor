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

    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) return actual.dato;
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevo = new Nodo(dato);
                nuevo.siguiente = actual.siguiente;
                actual.siguiente = nuevo;
                if (actual === this.cola) this.cola = nuevo;
                this.tamanio++;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }
                if (actual === this.cola) this.cola = anterior;
                this.tamanio--;
                return actual.dato;
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            return nodo === null ? 0 : 1 + contar(nodo.siguiente);
        }
        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            return nodo === null ? 0 : (nodo.dato.costo ?? 0) + sumar(nodo.siguiente);
        }
        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            if (nodo === null) return null;
            if (condicion(nodo.dato)) return nodo.dato;
            return buscar(nodo.siguiente);
        }
        return buscar(this.cabeza);
    }

    imprimirAlReves(escribir = console.log) {
        function visitar(nodo) {
            if (nodo === null) return;
            visitar(nodo.siguiente);
            escribir(nodo.dato);
        }
        visitar(this.cabeza);
    }

    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
