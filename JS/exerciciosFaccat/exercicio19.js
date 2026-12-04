let valor01, valor02

alert("Programa para ler maior valor digitado")

valor01 = parseFloat(prompt("Digite o primeiro valor:"))

valor02 = parseFloat(prompt("Digite o segundo valor:"))

if (valor01 > valor02)
{
    alert(`O maior valor foi ${valor01}`)
}
else
{
    alert(`O maior valor foi ${valor02}`)
}

// 19) Ler dois valores (considere que não serão lidos valores iguais) e escrever o maior deles.