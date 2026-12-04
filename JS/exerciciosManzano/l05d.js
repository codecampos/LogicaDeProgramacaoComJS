let contador, soma

alert("Programa para somar os números pares de 1 a 500")

soma = 0

for (contador = 1; contador <= 500; contador = contador + 1)
{
    if (contador % 2 === 0)
    {
        soma = soma + contador
    }
}

alert(`A soma é ${soma}`)

// L05D) Somar apenas os números com resto zero na divisão por 2.
