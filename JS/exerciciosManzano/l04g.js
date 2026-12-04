let contador, fator, fatorial, resultado

alert("Programa para calcular os fatoriais dos ímpares de 1 a 10")

resultado = ""

contador = 1

do
{
    if (contador % 2 !== 0)
    {
        fatorial = 1

        fator = 1

        do
        {
            fatorial = fatorial * fator
            fator = fator + 1
        }
        while (fator <= contador)

        resultado = resultado + `${contador}! = ${fatorial}\n`
    }
    contador = contador + 1
}
while (contador <= 10)

alert(`${resultado}`)

// L04G) Para cada ímpar, multiplicar os inteiros de 1 até o próprio número.
