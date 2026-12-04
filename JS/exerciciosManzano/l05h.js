let base, expoente, contador, potencia

alert("Programa para calcular uma potência")

base = parseFloat(prompt("Digite a base da potência:"))
expoente = parseFloat(prompt("Digite o expoente inteiro da potência:"))

if (expoente % 1 !== 0)
{
    alert("Digite um expoente inteiro")
}
else if (base === 0 && expoente < 0)
{
    alert("Zero com expoente negativo não tem resultado definido")
}
else
{
    potencia = 1

    if (expoente < 0)
    {
        base = 1 / base
        expoente = -expoente
    }

    for (contador = 1; contador <= expoente; contador = contador + 1)
    {
        potencia = potencia * base
    }

    alert(`O resultado da potência é ${potencia}`)
}

// L05H) Multiplicar a base repetidamente. Para expoente negativo, usar o inverso.
