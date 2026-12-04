let macaKg, morangoKg, morangoPreco, macaPreco, valorTotal

alert("Programa para calcular o valor da compra de maçãs e morangos")

macaKg = parseFloat(prompt("Digite quantos quilos(KG) de maçã você comprou:"))
morangoKg = parseFloat(prompt("Digite quantos quilos(KG) de morango você comprou:"))

if (morangoKg > 5) {
    morangoPreco = morangoKg * 2.20
} else {
    morangoPreco = morangoKg * 2.50
}

if (macaKg > 5) {
    macaPreco = macaKg * 1.50
} else {
    macaPreco = macaKg * 1.80
}

valorTotal = macaPreco + morangoPreco

if (macaKg + morangoKg > 8 || valorTotal > 25) {
    valorTotal = valorTotal - (valorTotal * 0.10)
}

alert("O valor a ser pago ficou: R$ " + valorTotal.toFixed(2))
/*37) Até 5 kg de cada fruta, o quilo do morango custa R$ 2,50 e o da maçã
custa R$ 1,80. Acima de 5 kg da fruta, o preço do quilo cai para R$ 2,20
ou R$ 1,50, respectivamente. Dar 10% de desconto no total se a compra
passar de 8 kg ou de R$ 25,00.*/
