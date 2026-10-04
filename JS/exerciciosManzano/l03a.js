alert("Programa para calcular tabuada do 1-10 do número digitado")

let numero = 0
let conta = 0
let contadora = 1

numero = parseInt(prompt("Digite um número:"))

while (contadora < 11) {
    conta = numero * contadora
alert(`${numero} x ${contadora} = ${conta}`)
contadora = contadora + 1
}