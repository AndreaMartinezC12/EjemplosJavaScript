function saludar(nombre){
    console.log("hola " + nombre)
}

//saludar("Andrea")

function sumar(a,b){
    return a+b
}

function calculararea(base, altura){
    const area = base * altura
    return area
}

// const resultado = sumar(3,5)
// console.log(resultado)

const resultado = calculararea(3,5)
console.log("El area es: ", resultado)