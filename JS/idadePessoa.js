let anos, meses, dias, idade

alert("Programa para saber anos, meses e dias de uma pessoa e expressar a idade em apenas dias")

anos = parseInt(prompt("Digite quantos anos de vida você tem:"))
meses = parseInt(prompt("Digite quantos meses de vida você tem:"))
dias = parseInt(prompt("Digite quantos dias de vida você tem:"))

anos = anos*365
meses = meses*30

idade = anos + meses + dias

alert(`Você tem ${idade} dias de vida `)

/*7) Faça um algoritmo que leia a idade de uma pessoa expressa em anos, meses e dias e escreva a idade
dessa pessoa expressa apenas em dias. Considerar ano com 365 dias e mês com 30 dias(Faccat).*/