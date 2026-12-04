let contador, resultado

alert("Programa para mostrar os números ímpares de 0 a 20")

resultado = ""

for (contador = 0; contador <= 20; contador = contador + 1)
{
    if (contador % 2 !== 0)
    {
        resultado = resultado + `${contador}\n`
    }
}

alert(`${resultado}`)

// L05E) Verificar o resto da divisão por 2 dentro da repetição.
