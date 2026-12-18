const assert = require("node:assert/strict");
const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/catalogo");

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
