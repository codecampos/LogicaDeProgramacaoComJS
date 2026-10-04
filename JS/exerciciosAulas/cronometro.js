//Cronômetro
//Temporizador
alert("Temporizador")
alert("Não Grita")
alert("Não Grita")
 
let horasDigitados = parseInt(prompt("Digite o valor das horas para configurar o temporizador :"))
let minutosDigitados = parseInt(prompt("Digite o valor dos minutos para configurar o temporizador :"))
let segundosDigitados = parseInt(prompt("Digite o valor dos segundos para configurar o temporizador :"))
 
for (let horas = horasDigitados; horas > -1; horas--) {
    for (let minutos = minutosDigitados; minutos > -1; minutos--) {
        for (let segundos = segundosDigitados; segundos > -1; segundos--) {
            console.log(horas + " : " + minutos + " : " + segundos)
 
        }
        segundosDigitados = 59
    }
    minutosDigitados = 59
}
 