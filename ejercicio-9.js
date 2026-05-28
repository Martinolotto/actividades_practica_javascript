// Actividad 9. Mini proyecto integrador
//Consigna: Declarar el nombre del estudiante y un arreglo con sus notas. Calcular el
//romedio recorriendo el arreglo con un bucle. Mostrar el nombre, el promedio y un
//mensaje según el resultado: "Muy bueno" si el promedio es 7 o más, "Aprobado" si es 6 o
//más, y "Desaprobado" si es menor que 6.
//Objetivo: Integrar variables, arreglos, bucles, condicionales e interpolación de strings en
//un programa completo.
//Pista: Necesitás una variable acumuladora para la suma, un bucle for para recorrer el
//arreglo, y un if/else if para clasificar el resultado. El método toFixed(1) formatea el
//promedio con un decimal.

const alumno = "Martino";
const notasAlumno = [8, 7, 6, 9, 5];
let totalSuma = 0;

for (let i = 0; i < notasAlumno.length; i++) {
    totalSuma = totalSuma + notasAlumno[i];
}

let promedioFinal = totalSuma / notasAlumno.length;
let rendimiento = "";

if (promedioFinal >= 7) {
    rendimiento = "Muy bueno";
} else if (promedioFinal >= 6) {
    rendimiento = "Aprobado";
} else {
    rendimiento = "Desaprobado";
}

console.log(`Nombre: ${alumno}`);
console.log(`Promedio: ${promedioFinal.toFixed(1)}`);
console.log(`Resultado: ${rendimiento}`);