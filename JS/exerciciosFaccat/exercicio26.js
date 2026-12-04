let quantidadeAtual, quantidadeMaxima, quantidadeMinima, quantidadeMedia

alert("Programa para verificar a necessidade de compra para o estoque")

quantidadeAtual = parseInt(prompt("Digite a quantidade atual em estoque:"))
quantidadeMaxima = parseInt(prompt("Digite a quantidade máxima em estoque:"))
quantidadeMinima = parseInt(prompt("Digite a quantidade mínima em estoque:"))

quantidadeMedia = (quantidadeMaxima + quantidadeMinima) / 2

alert(`A quantidade média é ${quantidadeMedia}`)

if (quantidadeAtual >= quantidadeMedia)
{
    alert("Não efetuar compra")
}
else
{
    alert("Efetuar compra")
}

/*26) Calcular e mostrar a média entre os limites máximo e mínimo do estoque.
Indicar compra quando a quantidade atual estiver abaixo dessa média.*/
