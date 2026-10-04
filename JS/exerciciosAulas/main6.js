let numero01, numero02, operacao

alert("Bem vindo")

numero01 = parseFloat(prompt("Digite o primeiro valor da operação"))
numero02 = parseFloat(prompt("Digite o segundo valor da operação"))
operacao = prompt("Digite o símbolo da operação que deseja realizar")

switch (operacao) {
    case "*":
        resultado = numero01 * numero02
        break
    case "/":
        resultado = numero01 / numero02
        break
    case "+":
        resultado = numero01 + numero02
        break
    case "-":
        resultado = numero01-numero02
    break
}

if (resultado)
{
    alert(`${numero01}j`)
}