//Actividad 8. Arreglo de notas
//Consigna: Creá un arreglo con 5 notas. Calculá el promedio usando un bucle y mostrá si el
//alumno aprobó o no.
//Objetivo: Practicar arreglos y bucles en conjunto.
//Pista: Recorre el arreglo sumando cada nota con un bucle for, luego se divide por notas.length
//ara obtener el promedio.
const notas = [7, 8, 5, 9, 6];
let sumaNotas = 0;

for (let i = 0; i < notas.length; i++) {
    sumaNotas = sumaNotas + notas[i];
}

let promedio = sumaNotas / notas.length;

console.log(`Promedio: ${promedio}`);
if (promedio >= 6) {
    console.log("El alumno aprobó");
} else {
    console.log("El alumno desaprobó");
}