const RegistroClinico = require("./dominio/RegistroClinico");
const datos = require("./datos");

function cargarRegistro() {
    const registro = new RegistroClinico();
    for (const [mascota, atencion] of datos) registro.registrarAtencion(mascota, atencion);
    return registro;
}

function mostrarHistoriales(registro, seleccion = null) {
    const pesos = monto => "$" + monto.toLocaleString("es-CO");
    for (const [mascota, historial] of registro.historiales) {
        if (seleccion !== null && !seleccion.has(mascota)) continue;
        let total = 0;
        let costosPendientes = 0;
        let fechaUltimaVacuna = null;
        const esVacunacion = atencion => atencion.motivo.startsWith("Vacunación");

        console.log("\n" + mascota);
        historial.recorrer(atencion => {
            const fecha = atencion.fecha ?? atencion.horaAtencion ?? "Sin fecha";
            const profesional = atencion.veterinario ?? "sin veterinario registrado";
            const costo = atencion.costo === null ? "costo sin registrar" : pesos(atencion.costo);
            console.log(`${fecha} · ${atencion.motivo} · ${profesional} · ${costo}`);
            if (atencion.costo === null) costosPendientes++;
            else total += atencion.costo;
            if (esVacunacion(atencion)) fechaUltimaVacuna = atencion.fecha;
        });

        const ultimaVacuna = historial.buscar(atencion =>
            esVacunacion(atencion) && atencion.fecha === fechaUltimaVacuna);
        console.log(`Atenciones: ${historial.obtenerTamanio()}`);
        if (costosPendientes === 0) console.log(`Costo total: ${pesos(total)}`);
        else console.log(`Subtotal con costos registrados: ${pesos(total)} · Pendientes: ${costosPendientes}`);
        console.log(`Última vacunación: ${ultimaVacuna?.fecha ?? "sin registro"}`);
    }
}

if (require.main === module) {
    console.log("Patitas v0.1 · Historiales clínicos");
    mostrarHistoriales(cargarRegistro());
}

module.exports = { cargarRegistro, mostrarHistoriales };
