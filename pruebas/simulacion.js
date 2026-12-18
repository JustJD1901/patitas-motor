const assert = require("node:assert/strict");
const { simular } = require("../src/simulacion");
const turnos = require("../src/turnos");

const { atenciones, promedios } = simular(turnos);
assert.deepEqual(atenciones.map(a => [a.mascota, a.horaAtencion, a.espera]), [
    ["Toby", "08:00", 0], ["Luna", "08:20", 10], ["Kira", "08:40", 15],
    ["Rocky", "09:00", 0], ["Max", "09:20", 75], ["Simón", "09:40", 80], ["Nala", "10:00", 80]
]);
assert.deepEqual(promedios, { Urgencia: 25 / 3, General: 235 / 4 });
assert.deepEqual(simular([]).atenciones, []);
assert.equal(simular([turnos[0], turnos[6]]).atenciones[1].horaAtencion, "09:00");
console.log("OK: simulación, promedios, sala vacía y salto a una llegada posterior.");

const integracion = require("../src/simulacion").ejecutarManana();
assert.equal(integracion.registro.historialDe("Lola").obtenerTamanio(), 3);
for (const turno of integracion.atenciones) {
    const historial = integracion.registro.historialDe(turno.mascota);
    const coincidencias = historial.aArreglo().filter(a => a.horaAtencion === turno.horaAtencion);
    assert.equal(coincidencias.length, 1);
    assert.equal(coincidencias[0].motivo, turno.motivo);
    assert.equal(coincidencias[0].costo, null);
}
assert.equal(integracion.aviso, "No hay turnos en espera.");
console.log("OK: siete historiales correctos, error revertido y aviso de sala vacía.");
