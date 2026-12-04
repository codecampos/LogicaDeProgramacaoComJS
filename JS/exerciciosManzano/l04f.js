let valor, soma, quantidade, media

alert("Programa para calcular a soma e a média dos valores positivos")

soma = 0
quantidade = 0

do
{
    valor = parseFloat(prompt("Digite um valor positivo ou um negativo para terminar:"))

    if (valor > 0)
    {
        soma = soma + valor
        quantidade = quantidade + 1
    }
}
while (valor >= 0)

if (quantidade > 0)
{
    media = soma / quantidade
    alert(`Soma: ${soma} Média: ${media} Total de valores: ${quantidade}`)
}
else
{
    alert(`Soma: ${soma} Média: sem valores positivos Total de valores: ${quantidade}`)
}

// L04F) Contar apenas os positivos e calcular a média quando houver valores.
