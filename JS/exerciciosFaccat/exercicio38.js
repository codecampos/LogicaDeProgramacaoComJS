let codigoUsuario, senha

alert("Programa para simular a verificação de usuário e senha")

codigoUsuario = Number(prompt("Digite o código de usuário:"))

if (codigoUsuario === 1234)
{
    senha = Number(prompt("Digite a senha:"))

    if (senha === 9999)
    {
        alert("Acesso permitido")
    }
    else
    {
        alert("senha incorreta")
    }
}
else
{
    alert("Usuário inválido!")
}

/*38) Na simulação, conferir o código 1234 antes de pedir a senha.
Liberar o acesso somente quando a senha digitada for 9999.*/
