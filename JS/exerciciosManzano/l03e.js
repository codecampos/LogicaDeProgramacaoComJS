let contador, potencia, resultado

alert("Programa para mostrar as potências de 3")

potencia = 1
resultado = ""

contador = 0

while (contador <= 15)
{
    resultado = resultado + `3 elevado a ${contador} = ${potencia}\n`
    potencia = potencia * 3
    contador = contador + 1
}

alert(`${resultado}`)

// L03E) Começar com 3 elevado a zero e multiplicar por 3 a cada passo.
