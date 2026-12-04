let contador, quadrado, resultado

alert("Programa para mostrar os quadrados dos inteiros de 15 a 200")

resultado = ""

for (contador = 15; contador <= 200; contador = contador + 1)
{
    quadrado = contador * contador
    resultado = resultado + `${contador} ao quadrado = ${quadrado}\n`
}

alert(`${resultado}`)

// L05A) Mostrar o quadrado de cada inteiro da faixa, incluindo as pontas.
