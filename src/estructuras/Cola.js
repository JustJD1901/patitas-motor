const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevo = new Nodo(dato);
        if (this.final === null) this.frente = nuevo;
        else this.final.siguiente = nuevo;
        this.final = nuevo;
        this.cantidad++;
    }

    desencolar() {
        if (this.frente === null) return null;
        const primero = this.frente;
        this.frente = primero.siguiente;
        if (this.frente === null) this.final = null;
        this.cantidad--;
        return primero.dato;
    }

    verFrente() {
        return this.frente === null ? null : this.frente.dato;
    }

    estaVacia() { return this.cantidad === 0; }
    tamanio() { return this.cantidad; }
}

module.exports = Cola;
