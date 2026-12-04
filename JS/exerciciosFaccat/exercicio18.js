let anoAtual, anoNascimento

alert("Programa para saber se usuário pode votar")

anoNascimento = parseInt(prompt("Digite o ano de nascimento:"))

anoAtual = parseInt(prompt("Digite o ano atual"))

if (anoAtual - anoNascimento >= 18)
{
    alert("Você poderá votar")
}
else
{
    alert("Você não pode votar")
}

/*18) Ler o ano atual e o ano de nascimento de uma pessoa. Escrever uma mensagem que diga se ela
poderá ou não votar este ano (não é necessário considerar o mês em que a pessoa nasceu).*/