let casa, totalAlto, totalBaixo, base

alert("Programa para calcular o total de grãos em um tabuleiro de xadrez")

casa = 1
totalAlto = 0
totalBaixo = 0
base = 10000000000

do
{
    // O novo total é o dobro do anterior mais um: 1, 3, 7, 15...
    totalBaixo = totalBaixo * 2 + 1
    totalAlto = totalAlto * 2

    if (totalBaixo >= base)
    {
        totalBaixo = totalBaixo - base
        totalAlto = totalAlto + 1
    }

    casa = casa + 1
}
while (casa <= 64)

// Na casa 64, o bloco baixo tem os dez algarismos necessários.
alert(`Total de grãos: ${totalAlto}${totalBaixo}`)

// L04D) Usar dois acumuladores do tipo Number para manter o total inteiro exato.
