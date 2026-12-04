let contador, anterior, atual, proximo, resultado

alert("Programa para mostrar os 15 primeiros termos de Fibonacci")

anterior = 0
atual = 1
resultado = ""

contador = 1

while (contador <= 15)
{
    resultado = resultado + `${atual}\n`
    proximo = anterior + atual
    anterior = atual
    atual = proximo
    contador = contador + 1
}

alert(`${resultado}`)

// L03G) Somar os dois termos anteriores para produzir o seguinte.
