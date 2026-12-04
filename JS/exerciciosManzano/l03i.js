let contador, valor, soma, media

alert("Programa para calcular a soma e a média de dez valores")

soma = 0

contador = 1

while (contador <= 10)
{
    valor = parseFloat(prompt("Digite o próximo valor:"))
    soma = soma + valor
    contador = contador + 1
}

media = soma / 10

alert(`Soma: ${soma}\nMédia: ${media}`)

// L03I) Ler dez valores, somar e dividir o total por dez.
