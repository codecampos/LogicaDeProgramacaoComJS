let contador, anterior, atual, proximo, resultado

alert("Programa para mostrar os 15 primeiros termos de Fibonacci")

anterior = 0
atual = 1
resultado = ""

for (contador = 1; contador <= 15; contador = contador + 1)
{
    resultado = resultado + `${atual}\n`
    proximo = anterior + atual
    anterior = atual
    atual = proximo
}

alert(`${resultado}`)

// L05I) Somar os dois termos anteriores para produzir o seguinte.
