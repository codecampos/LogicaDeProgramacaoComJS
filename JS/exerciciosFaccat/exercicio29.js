let valor01, valor02, valor03, soma

alert("Programa para somar os dois maiores de três valores")

valor01 = parseFloat(prompt("Digite o primeiro valor:"))
valor02 = parseFloat(prompt("Digite o segundo valor:"))
valor03 = parseFloat(prompt("Digite o terceiro valor:"))

if (valor01 < valor02 && valor01 < valor03)
{
    soma = valor02 + valor03
}
else if (valor02 < valor03)
{
    soma = valor01 + valor03
}
else
{
    soma = valor01 + valor02
}

alert(`A soma dos dois maiores valores é ${soma}`)

// 29) Ler três números distintos e mostrar a soma dos dois maiores.
