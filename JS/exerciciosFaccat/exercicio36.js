let idadeHomem01, idadeHomem02, idadeMulher01, idadeMulher02
let homemMaisVelho, homemMaisNovo, mulherMaisVelha, mulherMaisNova, soma, produto

alert("Programa para comparar as idades de dois homens e duas mulheres")

idadeHomem01 = parseInt(prompt("Digite a idade do primeiro homem:"))
idadeHomem02 = parseInt(prompt("Digite a idade do segundo homem:"))
idadeMulher01 = parseInt(prompt("Digite a idade da primeira mulher:"))
idadeMulher02 = parseInt(prompt("Digite a idade da segunda mulher:"))

if (idadeHomem01 > idadeHomem02)
{
    homemMaisVelho = idadeHomem01
    homemMaisNovo = idadeHomem02
}
else
{
    homemMaisVelho = idadeHomem02
    homemMaisNovo = idadeHomem01
}

if (idadeMulher01 > idadeMulher02)
{
    mulherMaisVelha = idadeMulher01
    mulherMaisNova = idadeMulher02
}
else
{
    mulherMaisVelha = idadeMulher02
    mulherMaisNova = idadeMulher01
}

soma = homemMaisVelho + mulherMaisNova
produto = homemMaisNovo * mulherMaisVelha

alert(`Soma das idades do homem mais velho e da mulher mais nova: ${soma}`)
alert(`Produto das idades do homem mais novo e da mulher mais velha: ${produto}`)

/*36) Dentro de cada par, as idades são diferentes. Somar a idade do homem
mais velho à da mulher mais nova e multiplicar a do homem mais novo pela
da mulher mais velha.*/
