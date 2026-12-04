let compras, resultado

alert("Programa para calcular maças compradas")

compras = parseInt(prompt("Digite quantas maças você comprou"))

if (compras >= 12)
{
    resultado = compras * 1
}
else
{
    resultado = compras * 1.30
}

alert(`O valor final das compras foi R$${resultado}`)

/*16) As maçãs custam R$ 1,30 cada se forem compradas menos de uma dúzia, e R$ 1,00 se forem
compradas pelo menos 12. Escreva um programa que leia o número de maçãs compradas, calcule e
escreva o custo total da compra.*/