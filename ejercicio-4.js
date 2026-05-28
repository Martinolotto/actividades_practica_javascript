//Actividad 4. Tabla de multiplicar
//Consigna: Crear una variable numero y mostrar su tabla de multiplicar del 1 al 10.
//Objetivo: Practicar bucles for.

let numero = 10
 console.log(`La tabla del ${numero} es: `);
for (let i = 0; i <= 10 ; i++) {
  let resultado = numero*i
  console.log(`${numero}x${i}=${resultado}`); 
}           