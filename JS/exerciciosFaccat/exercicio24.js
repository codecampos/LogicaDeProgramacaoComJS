let salarioFixoCentavos, vendasCentavos, comissaoCentavos, salarioTotal

alert("Programa para calcular salário com comissão")

salarioFixoCentavos = Math.round(parseFloat(prompt("Digite o salário fixo:")) * 100)
vendasCentavos = Math.round(parseFloat(prompt("Digite o valor total das vendas:")) * 100)

if (vendasCentavos > 150000)
{
    let vendasExcedentes = vendasCentavos - 150000

    comissaoCentavos = (150000 * 3 + vendasExcedentes * 5) / 100
}
else
{
    comissaoCentavos = vendasCentavos * 3 / 100
}

salarioTotal = Math.round(salarioFixoCentavos + comissaoCentavos) / 100

alert(`O salário total foi R$${salarioTotal.toFixed(2)}`)

/*24) Ler o salário fixo e o total das vendas. Somar ao salário uma comissão
de 3% sobre os primeiros R$ 1.500,00 e de 5% sobre a parcela acima desse limite.*/
