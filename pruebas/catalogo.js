const assert = require("node:assert/strict");
const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/dominio/catalogo");

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);
const lineas = [];
listarCatalogo(catalogo, 0, linea => lineas.push(linea));
assert.equal(lineas[0], "Patitas");
assert.ok(lineas.includes("      - Cardiología · $130.000"));

const ampliado = JSON.parse(JSON.stringify(catalogo));
const consultas = ampliado.subcategorias.find(c => c.nombre === "Consultas");
const especializada = consultas.subcategorias.find(c => c.nombre === "Especializada");
// Ejemplo estructural: reutiliza un servicio y un precio del catálogo de Moodle.
especializada.subcategorias.push({
    nombre: "Oftalmología", servicios: [consultas.servicios[0]], subcategorias: []
});
assert.equal(contarServicios(ampliado), 10);
assert.equal(profundidad(ampliado), 4);
const ampliadas = [];
listarCatalogo(ampliado, 0, linea => ampliadas.push(linea));
assert.ok(ampliadas.includes("      Oftalmología"));
assert.ok(ampliadas.includes("        - Consulta general · $60.000"));
assert.equal(contarServicios(catalogo), 9);
console.log("OK: catálogo original y ampliación hasta el cuarto nivel.");

const { buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require("../src/dominio/catalogo");
const cirugias = catalogo.subcategorias.find(c => c.nombre === "Cirugías");
const consultasOriginal = catalogo.subcategorias.find(c => c.nombre === "Consultas");
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };

assert.equal(buscarServicio(catalogo, "Rabia").precio, 45000);
assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.deepEqual(rutaDeServicio(catalogo, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
assert.deepEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
assert.equal(precioPaquete(cirugias), 702000);
assert.equal(precioPaquete(consultasOriginal), 351000);
assert.equal(precioPaquete(vacia), 0);
assert.deepEqual(serviciosEnRango(catalogo, 80000, 150000).map(s => s.nombre),
    ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"]);
assert.deepEqual(serviciosEnRango(catalogo, 45000, 45000).map(s => s.nombre), ["Rabia"]);
assert.deepEqual(serviciosEnRango(catalogo, 280000, 280000).map(s => s.nombre), ["Gata"]);
assert.deepEqual(serviciosEnRango(catalogo, 1, 2), []);
const noVisitar = { nombre: "No visitar", get servicios() { throw new Error("La búsqueda debió detenerse"); } };
assert.equal(buscarServicio({
    nombre: "Prueba", servicios: consultasOriginal.servicios, subcategorias: [noVisitar]
}, "Consulta general").precio, 60000);
console.log("OK: búsqueda temprana, rutas, descuento único, rangos y categoría vacía.");
