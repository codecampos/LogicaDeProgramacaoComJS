let cotacao, dolar, reais

alert("Programa para calcular o valor em reais")

cotacao = parseFloat(prompt("Digite a cotação atual do dólar:"))
dolar = parseFloat(prompt("Digite a quantidade de dólares disponível:"))

reais = cotacao * dolar

alert(`O valor em reais na cotação atual é: R$ ${reais.toFixed(2)}`)

// L01J) Multiplicar a quantidade de dólares pela cotação informada.
