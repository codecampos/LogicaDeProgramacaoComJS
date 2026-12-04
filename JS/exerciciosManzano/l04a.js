let contador, quadrado, resultado

alert("Programa para mostrar os quadrados dos inteiros de 15 a 200")

resultado = ""

contador = 15

do
{
    quadrado = contador * contador
    resultado = resultado + `${contador} ao quadrado = ${quadrado}\n`
    contador = contador + 1
}
while (contador <= 200)

alert(`${resultado}`)

// L04A) Mostrar o quadrado de cada inteiro da faixa, incluindo as pontas.
