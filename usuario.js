var edad = 17;
var nombre = "";
var correo = "";
var telefono = 0;
var estudiante = false;

const usuario = {
    nombre:"Andrea",
    edad: 30,
    correo: "andrea@gmail.com",
    telefono: 6141234567,
    estudiante: false,
    ocupacion:{
        puesto: "ingeniero",
        empresa: "Resideo"
    }
}

console.log(usuario);
console.log(usuario.correo);

usuario.genero = "femenino";
console.log(usuario)

