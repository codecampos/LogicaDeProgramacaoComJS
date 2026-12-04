let valor01, valor02

alert("Programa para escrever valores em ordem crescente")

valor01 = parseFloat(prompt("Digite o primeiro valor:"))

valor02 = parseFloat(prompt("Digite o segundo valor:"))

if (valor01 > valor02)
{
    alert(`${valor02}, ${valor01}`)
}
else
{
    alert(`${valor01}, ${valor02}`)
}

/*20) Ler dois valores (considere que não serão lidos valores iguais) e escrevê-los em ordem crescente.*/