const Recepcion = require("./Recepcion");
const turnos = require("./turnos");

function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
}

function aHora(minutos) {
    const h = String(Math.floor(minutos / 60)).padStart(2, "0");
    const m = String(minutos % 60).padStart(2, "0");
    return `${h}:${m}`;
}

function simular(turnos, duracion = 20) {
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

if (require.main === module) mostrarSimulacion(simular(turnos));

module.exports = { simular, mostrarSimulacion };
