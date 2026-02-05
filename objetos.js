var edad = 17;
var ine = false;
var dinero = false;
var acompanado = false;
var hora = 23;

const cliente = {
    nombre:"cris",
    edad:17,
    ine:false,
    dinero:false,
    acompanado:false,
    bolsa:{
        pantalonizq:"llaves",
        pantalonderecha:"cel",

    }
}

console.log(cliente.nombre)
console.log(cliente["dinero"])
console.log(cliente.bolsa.pantalonderecha)

cliente.nombre="cristian"
console.log(cliente.nombre)

cliente.cabello = "negro"
console.log(cliente)

// if (edad >= 18 && ine == true && (dinero == true || acompanado == true) && (hora >= 22 && hora <= 24)) {
//     console.log("si entras");
// } else {
//     let ola = "hola"
//     console.log("regresate a tu casa");
//     console.log(ola)
// }

// "var" es para que una variable sea gloal y "let" hace que exista unicamente en donde se usa