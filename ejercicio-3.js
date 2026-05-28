//Actividad 3. Clasificación por edad
//Consigna: Crear una variable edad y mostrar "Niño" si es menor de 13, "Adolescente" si tiene
//entre 13 y 17, y "Adulto" si tiene 18 o más.
//Objetivo: Practicar if, else if y else.

let edad = 13;

if (edad<13) {
    console.log("Niño");
}else if (edad>=13 || edad<=17){
    console.log("Adolescente");
}else {
    console.log("Adulto");
}