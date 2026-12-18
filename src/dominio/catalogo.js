const catalogo = {
    nombre: "Patitas", servicios: [], subcategorias: [
        { nombre: "Consultas", servicios: [
            { nombre: "Consulta general", precio: 60000 },
            { nombre: "Consulta a domicilio", precio: 90000 }
        ], subcategorias: [
            { nombre: "Especializada", servicios: [
                { nombre: "Dermatología", precio: 110000 },
                { nombre: "Cardiología", precio: 130000 }
            ], subcategorias: [] }
        ] },
        { nombre: "Cirugías", servicios: [], subcategorias: [
            { nombre: "Esterilización", servicios: [
                { nombre: "Gata", precio: 280000 },
                { nombre: "Perra", precio: 350000 }
            ], subcategorias: [] },
            { nombre: "Limpieza dental", servicios: [
                { nombre: "Con anestesia", precio: 150000 }
            ], subcategorias: [] }
        ] },
        { nombre: "Vacunas", servicios: [
            { nombre: "Rabia", precio: 45000 },
            { nombre: "Triple felina", precio: 85000 }
        ], subcategorias: [] }
    ]
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const hija of categoria.subcategorias) total += contarServicios(hija);
    return total;
}

function listarCatalogo(categoria, nivel = 0, escribir = console.log) {
    const sangria = "  ".repeat(nivel);
    escribir(sangria + categoria.nombre);
    for (const servicio of categoria.servicios) {
        escribir(`${sangria}  - ${servicio.nombre} · $${servicio.precio.toLocaleString("es-CO")}`);
    }
    for (const hija of categoria.subcategorias) listarCatalogo(hija, nivel + 1, escribir);
}

function profundidad(categoria) {
    let mayor = 0;
    for (const hija of categoria.subcategorias) mayor = Math.max(mayor, profundidad(hija));
    return mayor + 1;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) return servicio;
    }
    for (const hija of categoria.subcategorias) {
        const servicio = buscarServicio(hija, nombre);
        if (servicio !== null) return servicio;
    }
    return null;
}

function rutaDeServicio(categoria, nombre) {
    const ruta = [];
    function encontrar(actual) {
        ruta.push(actual.nombre);
        for (const servicio of actual.servicios) {
            if (servicio.nombre === nombre) {
                ruta.push(servicio.nombre);
                return true;
            }
        }
        for (const hija of actual.subcategorias) {
            if (encontrar(hija)) return true;
        }
        ruta.pop();
        return false;
    }
    return encontrar(categoria) ? ruta : null;
}

function sumarPrecios(categoria) {
    let suma = 0;
    for (const servicio of categoria.servicios) suma += servicio.precio;
    for (const hija of categoria.subcategorias) suma += sumarPrecios(hija);
    return suma;
}

function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    const encontrados = [];
    function recorrer(actual) {
        for (const servicio of actual.servicios) {
            if (servicio.precio >= min && servicio.precio <= max) encontrados.push(servicio);
        }
        for (const hija of actual.subcategorias) recorrer(hija);
    }
    recorrer(categoria);
    return encontrados;
}

module.exports = {
    catalogo, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
};
