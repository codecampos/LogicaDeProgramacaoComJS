let contador, soma

alert("Programa para somar os números pares de 1 a 500")

soma = 0

contador = 1

do
{
    if (contador % 2 === 0)
    {
        soma = soma + contador
    }
    contador = contador + 1
}
while (contador <= 500)

alert(`A soma é ${soma}`)

// L04B) Somar apenas os números com resto zero na divisão por 2.
