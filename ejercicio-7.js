//Actividad 7. Objeto estudiante
//Consigna: Creá un objeto con los datos de un estudiante (nombre, apellido, nota). Mostrá un
//mensaje con todos sus datos y si aprobó o no.
//Objetivo: Practicar la creación y acceso a propiedades de objetos.
//Pista: Usá la notación punto (objeto.propiedad) para acceder a los valores. El operador ternario
//es útil para mostrar el estado en una sola línea.

// Actividad 7
const estudiante = {
    nombre: "Martino",
    apellido: "Lotto",
    nota: 8
};

let condicion = "";
if (estudiante.nota >= 6) {
    condicion = "Aprobado";
} else {
    condicion = "Desaprobado";
}

console.log(`Estudiante: ${estudiante.nombre} ${estudiante.apellido}
Nota: ${estudiante.nota}
Estado: ${condicion}`);