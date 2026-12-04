let contador, resultado

alert("Programa para mostrar os números ímpares de 0 a 20")

resultado = ""

contador = 0

while (contador <= 20)
{
    if (contador % 2 !== 0)
    {
        resultado = resultado + `${contador}\n`
    }
    contador = contador + 1
}

alert(`${resultado}`)

// L03D) Verificar o resto da divisão por 2 dentro da repetição.
