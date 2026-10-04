let salario, reajuste, resultado

alert("Programa para calcular reajuste de salário de funcionário")
salario = parseFloat(prompt("Digite seu salario atualmente:"))
reajuste = parseFloat(prompt("Digite o reajuste:"))

resultado = salario + (salario * (reajuste / 100))

alert(`O reajuste do salário foi: R$${resultado}`)

/*9) Escreva um algoritmo para ler o salário mensal atual de um funcionário e o percentual de reajuste.
Calcular e escrever o valor do novo salário(Faccat).*/