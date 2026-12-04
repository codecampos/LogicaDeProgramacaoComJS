let cotacao, reais, dolar

alert("Programa para calcular o valor em dólares")

cotacao = parseFloat(prompt("Digite a cotação atual do dólar:"))
reais = parseFloat(prompt("Digite a quantidade de reais disponível:"))

dolar = reais / cotacao

alert(`O valor em dólares na cotação atual é: US$ ${dolar.toFixed(2)}`)

// L01K) Dividir a quantidade de reais pela cotação informada.
