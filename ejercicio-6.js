//Actividad 6. Pares e impares
//Consigna: Recorrer los números del 1 al 20 y mostrar si cada número es par o impar.
//Objetivo: Usar módulo y condicionales.
//Pista: Recordá que numero % 2 === 0 permite saber si un número es par.

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(`${i} es par`);
    } else {
        console.log(`${i} es impar`);
    }
}