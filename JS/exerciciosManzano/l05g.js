let contador, potencia, resultado

alert("Programa para mostrar as potências de 3")

potencia = 1
resultado = ""

for (contador = 0; contador <= 15; contador = contador + 1)
{
    resultado = resultado + `3 elevado a ${contador} = ${potencia}\n`
    potencia = potencia * 3
}

alert(`${resultado}`)

// L05G) Começar com 3 elevado a zero e multiplicar por 3 a cada passo.
