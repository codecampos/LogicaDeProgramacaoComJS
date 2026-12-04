let tipoCombustivel, litros, valorPago, desconto

alert("Programa para calcular o valor a pagar pelo combustível")

litros = parseFloat(prompt("Digite quantos litros deseja:"))
tipoCombustivel = prompt("Digite o tipo de combustível (A | G):")

if (tipoCombustivel == "A" || tipoCombustivel == "a") {
    valorPago = litros * 2.90

    if (litros <= 20) {
        desconto = (valorPago * 3) / 100
    } else {
        desconto = (valorPago * 5) / 100
    }

} else if (tipoCombustivel == "G" || tipoCombustivel == "g") {
    valorPago = litros * 3.30

    if (litros <= 20) {
        desconto = (valorPago * 4) / 100
    } else {
        desconto = (valorPago * 6) / 100
    }
}

valorPago = valorPago - desconto

alert("O valor a ser pago ficou: R$ " + valorPago.toFixed(2))

/*35) Ler os litros e o tipo. Álcool custa R$ 2,90 por litro e tem desconto
de 3% até 20 L ou 5% acima disso. Para gasolina, o litro custa R$ 3,30
e os descontos nessas duas faixas são de 4% e 6%.*/
