//console.log("Hola mundo")
var numero
numero = 10
//console.log(numero)

var variable
variable = [0,1,2]
variable = ["kevin","katy","kaleb"]
variable = [0, 1, "kaleb"]
//console.log(variable)

//OPERACIONES
//asignar
variable = 10
variable = 5 + variable //suma
variable = 35-variable //resta
variable = variable * 2 //multiplicacion 20*2
//console.log(variable)

comprobacion = variable == 30;
variable = variable > 35

variable += 10 //variable = variable+10


//instrucciones de control
//if
// var pagos = 13
// if (pagos >= 50) {
//     console.log("ya pago todo fino")
// } else{
//     console.log("paga rata", 50 - pagos, "$ te falta")
// }

// var edad = 17
// var ine = false
// var dinero = false
// var acompanado = false
// var hora = 23

// if (edad >= 18 && ine == true && (dinero == true || acompanado == true) && (hora >= 22 && hora <= 24)) {
//     console.log("si entras")
// } else {
//     console.log("regresate a tu casa")
// }


// var cont = 0;
// var flag = false;

// while(!flag){
//     console.log("Hola, saludo numero = ", cont);
//     cont++;
//     if(cont == 100){
//         flag = true;
//     }
// }

// var numero = 6

// while(!(numero >= 1 && numero <= 5))
// {
//     console.log("Ingresa un numero del 1 al 5"

// const dia = 5
// switch (dia) {
//     case 1:
//         console.log("Lunes")
//         break;
//     case 2:
//         console.log("Martes")
//         break;
//     case 3:
//         console.log("Miercoles")
//         break;
//     case 4:
//         console.log("Jueves")
//         break;
//     case 5:
//         console.log("Viernes")
//         break;
//     case 6:
//         console.log("Sabado")
//         break;
//     case 7:
//         console.log("Domingo")
//         break;

//     default:
//         "0 miedo"
//         break;
// }

// const semaforo = "verde"

// switch (semaforo) {
//     case "verde":
//         console.log("Avanza")
//         break;
//     case "amarillo":
//         console.log("Empieza a detenerte")
//         break;
//     case "rojo":
//         console.log("Detente")
//         break;

//     default:
//         console.log("Ese no es un color del semaforo")
//         break;
// }

// const opcion = 3

// switch (opcion) {
//     case 1:
//         console.log("Ver perfil")
//         break;
//     case 2:
//         console.log("Editar perfil")
//         break;
//     case 3:
//         console.log("Cerrar sesion")
//         break;

//     default:
//         console.log("No es una opcion valida")
//         break;
// }

// const calificacion = 92

// switch (true) {
//     case (calificacion >= 90 && calificacion <= 100):
//         console.log("Excelente")
//         break;
//     case (calificacion >= 80 && calificacion <= 89):
//         console.log("Bueno")
//         break;
//     case (calificacion >= 70 && calificacion <= 79):
//         console.log("Regular")
//         break;
//     case (calificacion < 70):
//         console.log("Reprobado")
//         break;
//     default:
//          console.log("No es una calificacion valida")
//         break;
// }

var edad = 17
var ine = false
var dinero = false
var acompanado = false
var hora = 23

if (edad >= 18 && ine == true && (dinero == true || acompanado == true) && (hora >= 22 && hora <= 24)) {
    console.log("si entras")
} else {
    console.log("regresate a tu casa")
}