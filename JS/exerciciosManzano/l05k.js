let contador, fator, fatorial, resultado

alert("Programa para calcular os fatoriais dos ímpares de 1 a 10")

resultado = ""

for (contador = 1; contador <= 10; contador = contador + 1)
{
    if (contador % 2 !== 0)
    {
        fatorial = 1

        for (fator = 1; fator <= contador; fator = fator + 1)
        {
            fatorial = fatorial * fator
        }

        resultado = resultado + `${contador}! = ${fatorial}\n`
    }
}

alert(`${resultado}`)

// L05K) Para cada ímpar, multiplicar os inteiros de 1 até o próprio número.
