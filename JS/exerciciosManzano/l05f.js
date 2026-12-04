let contador, resultado

alert("Programa para mostrar os números divisíveis por 4 abaixo de 200")

resultado = ""

for (contador = 1; contador <= 199; contador = contador + 1)
{
    if (contador % 4 === 0)
    {
        resultado = resultado + `${contador}\n`
    }
}

alert(`${resultado}`)

// L05F) Começar em 1 e verificar o resto da divisão por 4 a cada passagem.
