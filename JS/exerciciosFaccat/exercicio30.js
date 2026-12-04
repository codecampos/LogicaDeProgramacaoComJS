let valor01, valor02, valor03, auxiliar

alert("Programa para mostrar três valores em ordem crescente")

valor01 = parseFloat(prompt("Digite o primeiro valor:"))
valor02 = parseFloat(prompt("Digite o segundo valor:"))
valor03 = parseFloat(prompt("Digite o terceiro valor:"))

if (valor01 > valor02)
{
    auxiliar = valor01
    valor01 = valor02
    valor02 = auxiliar
}

if (valor02 > valor03)
{
    auxiliar = valor02
    valor02 = valor03
    valor03 = auxiliar
}

if (valor01 > valor02)
{
    auxiliar = valor01
    valor01 = valor02
    valor02 = auxiliar
}

alert(`${valor01}, ${valor02}, ${valor03}`)

// 30) Ler três números distintos e mostrá-los do menor para o maior.
