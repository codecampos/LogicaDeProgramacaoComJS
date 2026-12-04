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

    contador = 1

    while (contador <= expoente)
    {
        potencia = potencia * base
        contador = contador + 1
    }

    alert(`O resultado da potência é ${potencia}`)
}

// L03F) Multiplicar a base repetidamente. Para expoente negativo, usar o inverso.
