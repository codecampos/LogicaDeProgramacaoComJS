let nome, altura, sexo, resultado

alert("Programa para aplicar a fórmula do exercício a dados fictícios")

nome = prompt("Digite um nome fictício:")
altura = parseFloat(prompt("Digite a altura:"))
sexo = prompt("Digite o sexo (M/F):")

if (sexo == "m" || sexo == "M") {
    resultado = (72.7 * altura) - 58
    alert(nome + " - Resultado da fórmula: " + resultado.toFixed(2))
} else if (sexo == "f" || sexo == "F") {
    resultado = (62.1 * altura) - 44.7
    alert(nome + " - Resultado da fórmula: " + resultado.toFixed(2))
} else {
    alert("Sexo inválido")
}

/*23) Identificar os erros no algoritmo de peso ideal e corrigir a solução.
Faltava ler a altura antes do cálculo. O nome era lido e ficava sem uso.
Na comparação, "M" é um texto. O segundo cálculo deve ser aplicado somente para "F".
Fórmulas: (72.7 * altura) - 58 para M e (62.1 * altura) - 44.7 para F.*/
