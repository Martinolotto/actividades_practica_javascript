//Actividad 1. Datos personales
//Consigna: Creá variables para tu nombre, edad, carrera y si estás cursando actualmente. Mostrá
//un mensaje completo usando interpolación de strings.
//Pista: Pensá cuáles variables deberían ser const y cuáles let.

const nombre = "Martino";
let edad = 18;
const carrera = "Desarrollo de Software";
let cursa = true;

let estadoCursada = "";

if (cursa==true){
    estadoCursada = "Si"
} else {
    estadoCursada = "No"
}


console.log(`  Nombre: ${nombre} 
  Edad: ${edad} 
  Carrera: ${carrera}
  Está cursando?: ${estadoCursada}`);



