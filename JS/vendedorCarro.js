let carrosVendidos, valorTotalVendas, salario, vendido, resultado

alert("Programa para calcular o salário final do vendedor")

carrosVendidos = parseFloat(prompt("Digite seu o total de carros vendidos:")) //10
valorTotalVendas = parseFloat(prompt("Digite o valor total de vendas:")) //10,000 + 500(5%)
salario = parseFloat(prompt("Digite o salário do vendedor:")) //1000
vendido = parseFloat(prompt("Digite o valor vendido por carro:")) //1000 +20


resultado = (carrosVendidos*vendido)+salario+(valorTotalVendas * (5 / 100))

alert(`O valor final do salário foi: ${resultado}`)

/*11) Uma revendedora de carros usados paga a seus funcionários vendedores um salário fixo por mês,
mais uma comissão também fixa para cada carro vendido e mais 5% do valor das vendas por ele
efetuadas. Escrever um algoritmo que leia o número de carros por ele vendidos, o valor total de suas
vendas, o salário fixo e o valor que ele recebe por carro vendido. Calcule e escreva o salário final do
vendedor(Faccat).*/