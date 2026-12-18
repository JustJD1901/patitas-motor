const RegistroClinico = require("./RegistroClinico");
const datos = require("./datos");

function cargarRegistro() {
    const registro = new RegistroClinico();
    for (const [mascota, atencion] of datos) registro.registrarAtencion(mascota, atencion);
    return registro;
}

function mostrarHistoriales(registro) {
    const pesos = monto => "$" + monto.toLocaleString("es-CO");
    for (const [mascota, historial] of registro.historiales) {
        let total = 0;
        let fechaUltimaVacuna = null;
        const esVacunacion = atencion => atencion.motivo.startsWith("Vacunación");

        console.log("\n" + mascota);
        historial.recorrer(atencion => {
            console.log(`${atencion.fecha} · ${atencion.motivo} · ${atencion.veterinario} · ${pesos(atencion.costo)}`);
            total += atencion.costo;
            if (esVacunacion(atencion)) fechaUltimaVacuna = atencion.fecha;
        });

        const ultimaVacuna = historial.buscar(atencion =>
            esVacunacion(atencion) && atencion.fecha === fechaUltimaVacuna);
        console.log(`Atenciones: ${historial.obtenerTamanio()}`);
        console.log(`Costo total: ${pesos(total)}`);
        console.log(`Última vacunación: ${ultimaVacuna?.fecha ?? "sin registro"}`);
    }
}

if (require.main === module) {
    console.log("Patitas v0.1 · Historiales clínicos");
    mostrarHistoriales(cargarRegistro());
}

module.exports = { cargarRegistro, mostrarHistoriales };
