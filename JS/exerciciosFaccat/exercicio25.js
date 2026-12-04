let numeroConta, saldo, debito, credito, saldoAtual

alert("Programa para calcular o saldo atual da conta")

numeroConta = prompt("Digite o número da conta:")
saldo = parseFloat(prompt("Digite o saldo da conta:"))
debito = parseFloat(prompt("Digite o valor do débito:"))
credito = parseFloat(prompt("Digite o valor do crédito:"))

saldoAtual = parseFloat((saldo - debito + credito).toFixed(2))

alert(`O saldo atual da conta ${numeroConta} é R$${saldoAtual.toFixed(2)}`)

if (saldoAtual >= 0)
{
    alert("Saldo Positivo")
}
else
{
    alert("Saldo Negativo")
}

/*25) Ler a conta, o saldo, o débito e o crédito. Mostrar o saldo atualizado
e classificá-lo como positivo se for zero ou mais, ou negativo se for menor que zero.*/
