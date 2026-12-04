let x, y, z, resposta

alert("Programa para conferir o teste de mesa")

x = parseFloat(prompt("Digite o valor de X:"))
y = parseFloat(prompt("Digite o valor de Y:"))

z = (x * y) + 5

if (z <= 0)
{
    resposta = "A"
}
else if (z <= 100)
{
    resposta = "B"
}
else
{
    resposta = "C"
}

alert(`Z = ${z} e Resposta = ${resposta}`)

/*34) Calcular Z a partir de X e Y e conferir a classificação no teste de mesa.

X    Y    Z    Resposta
3    2    11   B
150  3    455  C
7   -1    -2   A
-2   5    -5   A
50   3    155  C
*/
