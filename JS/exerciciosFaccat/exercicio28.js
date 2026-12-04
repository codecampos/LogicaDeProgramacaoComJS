let valor01, valor02, valor03, maiorValor

alert("Programa para encontrar o maior de três valores")

valor01 = parseFloat(prompt("Digite o primeiro valor:"))
valor02 = parseFloat(prompt("Digite o segundo valor:"))
valor03 = parseFloat(prompt("Digite o terceiro valor:"))

if (valor01 > valor02 && valor01 > valor03)
{
    maiorValor = valor01
}
else if (valor02 > valor03)
{
    maiorValor = valor02
}
else
{
    maiorValor = valor03
}

alert(`O maior valor foi ${maiorValor}`)

// 28) Ler três números distintos e mostrar o maior.
