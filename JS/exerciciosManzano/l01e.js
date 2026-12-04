let prestacao, valor, taxa, tempo

alert("Programa para calcular prestação em atraso")

valor = parseFloat(prompt("Digite o valor:"))
taxa = parseFloat(prompt("Digite a taxa:"))
tempo = parseFloat(prompt("Digite o tempo:"))

prestacao = valor + (valor * taxa / 100) * tempo

alert(`O valor da prestação atrasada é: R$ ${prestacao.toFixed(2)}`)