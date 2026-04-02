const nombre = prompt("Ingrese su nombre");
const edad = parseInt(prompt("Ingrese su edad"));
const contraseña = prompt("Ingrese su contraseña");

if (nombre == "") {
    console.log("Error, porfavor ingrese un nombre");
} else if (edad <18) {
    console.log("Ingreso denegado, sos menor de edad");
} else if (contraseña.length < 6) {
    console.log("La contraseña debe tener un minimo de 6 caracteres");
} else {
    console.log("Bienvenido al sistema, datos correctos")
    console.log(`Datos del usuario... Nombre: ${nombre}, Edad: ${edad}, Contraseña: ${contraseña} `)
}

let edadFuturo = edad + 10
console.log(`Datos del usuario: tu nombre es ${nombre} y en un futuro de 10 años vas a tener ${edadFuturo} años, mientras tu contraseña sigue siendo igual ${contraseña}`)
