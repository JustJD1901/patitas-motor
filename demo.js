const { catalogo, listarCatalogo, rutaDeServicio, precioPaquete } = require("./src/dominio/catalogo");
const { ejecutarManana, mostrarSimulacion } = require("./src/simulacion");
const { mostrarHistoriales } = require("./src/reporte");

console.log("Patitas v1.0\n\n1. Catálogo de servicios");
listarCatalogo(catalogo);

const manana = ejecutarManana();
console.log("\n2. Simulación de la mañana");
mostrarSimulacion(manana);
console.log(manana.aviso);

console.log("\n3. Corrección con deshacer y rehacer");
for (const mensaje of manana.mensajes) console.log(mensaje);

console.log("\n4. Historiales finales");
mostrarHistoriales(manana.registro);

console.log("\n5. Búsqueda, ruta y precio de paquete");
const ruta = rutaDeServicio(catalogo, "Gata");
console.log(ruta.join(" › "));
const cirugias = catalogo.subcategorias.find(c => c.nombre === "Cirugías");
console.log("Paquete Cirugías: $" + precioPaquete(cirugias).toLocaleString("es-CO"));
