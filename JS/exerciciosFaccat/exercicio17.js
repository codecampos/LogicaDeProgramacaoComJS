let nota01, nota02, resultado 

alert("Programa para ler e calcular média da nota do aluno")

nota01 = parseFloat(prompt("Digite a primeira nota:"))

nota02 = parseFloat(prompt("Digite a segunda nota"))

resultado = (nota01+nota02) / 2

if (resultado > 5)
{
    alert(`Sua nota foi ${resultado}. Parabéns! o aluno foi aprovado!`)
}
else
{
    alert(`Sua nota foi ${resultado}. Infelizmente o aluno foi reprovado :(`)
}

/*17) Ler as notas da 1a. e 2a. avaliações de um aluno. Calcular a média aritmética simples e escrever
uma mensagem que diga se o aluno foi ou não aprovado (considerar que nota igual ou maior que 6 o
aluno é aprovado). Escrever também a média calculada*/