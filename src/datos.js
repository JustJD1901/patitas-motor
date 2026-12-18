function atencion(fecha, motivo, veterinario, costo) {
    return { fecha, motivo, veterinario, costo };
}

module.exports = [
    ["Lola", atencion("02/02", "Vacunación anual", "Dra. Ríos", 85000)],
    ["Lola", atencion("15/03", "Control de peso", "Dr. Gómez", 40000)],
    ["Lola", atencion("20/05", "Limpieza dental", "Dra. Ríos", 150000)],
    ["Toby", atencion("10/01", "Consulta por cojera", "Dr. Gómez", 60000)],
    ["Toby", atencion("12/01", "Radiografía de pata", "Dr. Gómez", 120000)],
    ["Toby", atencion("05/04", "Vacunación anual", "Dra. Ríos", 85000)],
    ["Mía", atencion("18/02", "Esterilización", "Dra. Ríos", 280000)],
    ["Mía", atencion("25/02", "Control posquirúrgico", "Dra. Ríos", 0)]
];
