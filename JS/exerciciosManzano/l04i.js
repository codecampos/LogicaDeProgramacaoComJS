let valor, maiorValor, menorValor, quantidade

alert("Programa para encontrar o maior e o menor inteiro positivo")

quantidade = 0

do
{
    valor = parseInt(prompt("Digite um inteiro positivo ou um negativo para terminar:"))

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
}
while (valor >= 0)

if (quantidade > 0)
{
    alert(`Maior valor: ${maiorValor}\nMenor valor: ${menorValor}`)
}
else
{
    alert("Nenhum inteiro positivo foi informado")
}

// L04I) Atualizar os extremos a cada positivo e encerrar ao ler um negativo.
