let contador, resultado

alert("Programa para mostrar os números divisíveis por 4 abaixo de 200")

resultado = ""

contador = 1

do
{
    if (contador % 4 === 0)
    {
        resultado = resultado + `${contador}\n`
    }
    contador = contador + 1
}
while (contador <= 199)

alert(`${resultado}`)

// L04C) Começar em 1 e verificar o resto da divisão por 4 a cada passagem.
