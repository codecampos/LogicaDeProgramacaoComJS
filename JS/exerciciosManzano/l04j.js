let contador, entrada, posicao, casas, inteiro
let dividendo, divisor, casasDividendo, casasDivisor
let quociente, resto, passo, parcela, vezes

alert("Programa para calcular o quociente inteiro por subtrações")

contador = 1

do
{
    if (contador == 1)
    {
        entrada = prompt("Digite o dividendo:")
    }
    else
    {
        entrada = prompt("Digite o divisor:")
    }

    // Ler as casas antes de converter conserva todos os algarismos digitados.
    entrada = entrada.trim().toLowerCase().replace(",", ".")
    casas = 0
    posicao = entrada.indexOf("e")
    if (posicao != -1)
    {
        casas = -parseInt(entrada.slice(posicao + 1))
        entrada = entrada.slice(0, posicao)
    }

    posicao = entrada.indexOf(".")
    if (posicao != -1)
    {
        casas = casas + entrada.length - posicao - 1
        entrada = entrada.replace(".", "")
    }

    inteiro = BigInt(entrada)

    if (contador == 1)
    {
        dividendo = inteiro
        casasDividendo = casas
    }
    else
    {
        divisor = inteiro
        casasDivisor = casas
    }

    contador = contador + 1
}
while (contador <= 2)

if (divisor == 0n)
{
    alert("Não é possível dividir por zero")
}
else
{
    // Na mesma escala, 0.3 e 0.1 viram 3 e 1.
    casas = Math.max(casasDividendo, casasDivisor)
    resto = dividendo * 10n ** BigInt(casas - casasDividendo)
    passo = divisor * 10n ** BigInt(casas - casasDivisor)

    if (resto < 0n)
    {
        resto = -resto
    }

    if (passo < 0n)
    {
        passo = -passo
    }

    quociente = 0n
    parcela = passo
    vezes = 1n

    if (resto >= passo)
    {
        do
        {
            // Dobrar a parcela permite contar várias subtrações de uma vez.
            if (parcela * 2n <= resto)
            {
                parcela = parcela * 2n
                vezes = vezes * 2n
            }
            else
            {
                resto = resto - parcela
                quociente = quociente + vezes
                parcela = passo
                vezes = 1n
            }
        }
        while (resto >= passo)
    }

    if (dividendo * divisor < 0n)
    {
        quociente = -quociente
    }

    alert(`O quociente inteiro é ${quociente}`)
}

// L04J) Contar as subtrações possíveis e aplicar o sinal ao quociente.
