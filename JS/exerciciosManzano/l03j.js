let contador, soma, quantidade, media

alert("Programa para calcular a soma e a média dos pares de 50 a 70")

contador = 50
soma = 0
quantidade = 0

while (contador <= 70)
{
    soma = soma + contador
    quantidade = quantidade + 1
    contador = contador + 2
}

media = soma / quantidade

alert(`Soma: ${soma} Média: ${media}`)

// L03J) Percorrer apenas os pares de 50 a 70 e contar quantos foram somados.
