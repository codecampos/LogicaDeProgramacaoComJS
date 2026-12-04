let valor, maiorValor, menorValor, quantidade

alert("Programa para encontrar o maior e o menor inteiro positivo")

quantidade = 0

valor = parseInt(prompt("Digite um inteiro positivo ou um negativo para terminar:"))

while (valor >= 0)
{
    if (valor > 0)
    {
        if (quantidade === 0 || valor > maiorValor)
        {
            maiorValor = valor
        }
        if (quantidade === 0 || valor < menorValor)
        {
            menorValor = valor
        }
        quantidade = quantidade + 1
    }

    valor = parseInt(prompt("Digite um inteiro positivo ou um negativo para terminar:"))
}

if (quantidade > 0)
{
    alert(`Maior valor: ${maiorValor} Menor valor: ${menorValor}`)
}
else
{
    alert("Nenhum inteiro positivo foi informado")
}

// L03L) Atualizar os extremos a cada positivo e encerrar ao ler um negativo.
