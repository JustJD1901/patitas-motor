const Recepcion = require("./dominio/Recepcion");
const turnos = require("./turnos");
const Editor = require("./dominio/Editor");
const { cargarRegistro, mostrarHistoriales } = require("./reporte");

function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
}

function aHora(minutos) {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0");
    const m = String(minutos % 60).padStart(2, "0");
    return `${h}:${m}`;
}

function simular(turnos, duracion = 20, alTerminar = () => {}) {
    const llegadas = turnos.map(turno => ({ turno, minuto: aMinutos(turno.horaLlegada) }))
        .sort((a, b) => a.minuto - b.minuto);
    const recepcion = new Recepcion();
    const atenciones = [];
    const sumas = { Urgencia: 0, General: 0 };
    const cantidades = { Urgencia: 0, General: 0 };
    let siguienteLlegada = 0;
    let reloj = llegadas[0]?.minuto ?? 0;

    while (atenciones.length < llegadas.length) {
        while (siguienteLlegada < llegadas.length && llegadas[siguienteLlegada].minuto <= reloj) {
            recepcion.registrarLlegada(llegadas[siguienteLlegada].turno);
            siguienteLlegada++;
        }

        const turno = recepcion.llamarSiguiente();
        if (turno === null) {
            reloj = llegadas[siguienteLlegada].minuto;
            continue;
        }

        const espera = reloj - aMinutos(turno.horaLlegada);
        const atencion = { ...turno, horaAtencion: aHora(reloj), espera };
        atenciones.push(atencion);
        sumas[turno.tipo] += espera;
        cantidades[turno.tipo]++;
        reloj += duracion;
        alTerminar(atencion, atenciones.length);
    }

    const promedios = {};
    for (const tipo of ["Urgencia", "General"]) {
        promedios[tipo] = cantidades[tipo] === 0 ? null : sumas[tipo] / cantidades[tipo];
    }
    return { atenciones, promedios };
}

function mostrarSimulacion({ atenciones, promedios }) {
    console.table(atenciones.map(({ mascota, tipo, horaLlegada, horaAtencion, espera }) => ({
        Mascota: mascota, Tipo: tipo, Llegada: horaLlegada, Inicio: horaAtencion, "Espera (min)": espera
    })));
    for (const [tipo, promedio] of Object.entries(promedios)) {
        console.log(`${tipo}: ${promedio === null ? "sin turnos" : promedio.toFixed(2) + " min de espera promedio"}`);
    }
}

function ejecutarManana() {
    const registro = cargarRegistro();
    const editor = new Editor(registro);
    const mensajes = [];

    const resultado = simular(turnos, 20, (turno, orden) => {
        // La rúbrica da hora y motivo, pero no fecha, profesional ni tarifa.
        const atencion = {
            fecha: null, motivo: turno.motivo, veterinario: null, costo: null,
            horaAtencion: turno.horaAtencion
        };

        if (orden === 1) {
            const equivocada = "Lola";
            editor.agregar(equivocada, atencion);
            mensajes.push(`Registro equivocado: ${turno.motivo} en ${equivocada}.`);
            editor.deshacer();
            mensajes.push("Deshacer: se retira la atención equivocada.");
            editor.rehacer();
            mensajes.push("Rehacer: se restaura temporalmente la acción para mostrar la pila.");
            editor.deshacer();
            mensajes.push(`Deshacer y corregir: se registra la atención en ${turno.mascota}.`);
        }
        editor.agregar(turno.mascota, atencion);
    });

    const salaVacia = new Recepcion();
    const aviso = salaVacia.llamarSiguiente() === null ? "No hay turnos en espera." : "";
    return { ...resultado, registro, mensajes, aviso };
}

if (require.main === module) {
    const manana = ejecutarManana();
    console.log("Patitas v0.2 · Recepción");
    mostrarSimulacion(manana);
    for (const mensaje of manana.mensajes) console.log(mensaje);
    console.log(manana.aviso);
    mostrarHistoriales(manana.registro, new Set(manana.atenciones.map(a => a.mascota)));
}

module.exports = { simular, mostrarSimulacion, ejecutarManana };
