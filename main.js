const readline = require('readline')

var r1 = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

r1.question('Ingresar su nombre: ', function(respuesta){
    console.log('Hola' + respuesta)
    r1.close()
})