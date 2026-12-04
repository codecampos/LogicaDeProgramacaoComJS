let horasTrabalhadas, salarioHora, salarioTotal

alert("Programa para calcular hora extra")

horasTrabalhadas = parseFloat(prompt("Digite quantas horas você trabalhou:"))
salarioHora = parseFloat(prompt("Digite quanto você recebe por hora:"))

if (horasTrabalhadas > 160)
{
    let horasExtras = horasTrabalhadas - 160

    salarioTotal = (160 * salarioHora) + (horasExtras * salarioHora * 1.5)
}
else
{
    salarioTotal = salarioHora * horasTrabalhadas
}

alert(`O salário total do funcionário foi R$${salarioTotal}`)

/*22) A jornada de trabalho semanal de um funcionário é de 40 horas. O funcionário que trabalhar mais
de 40 horas receberá hora extra, cujo cálculo é o valor da hora regular com um acréscimo de 50%.
Escreva um algoritmo que leia o número de horas trabalhadas em um mês, o salário por hora e escreva
o salário total do funcionário, que deverá ser acrescido das horas extras, caso tenham sido trabalhadas
(considere que o mês possua 4 semanas exatas).*/
