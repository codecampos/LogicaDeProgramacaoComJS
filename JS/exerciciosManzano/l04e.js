let contador, valor, fator, fatorial, soma

alert("Programa para somar os fatoriais de quinze inteiros")

soma = 0n

contador = 1

do
{
    valor = parseInt(prompt("Digite um inteiro não negativo:"))

    if (valor >= 0)
    {
        fator = 1n
        fatorial = 1n

        do
        {
            fatorial = fatorial * fator
            fator = fator + 1n
        }
        while (fator <= valor)

        soma = soma + fatorial
    }
    else
    {
        alert("O fatorial é definido para inteiros não negativos")
    }
    contador = contador + 1
}
while (contador <= 15)

alert(`A soma dos fatoriais é ${soma}`)

// L04E) Calcular cada fatorial por multiplicações e usar BigInt para somar com exatidão.
