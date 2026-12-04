let contador, numero, produto, resultado

alert("Programa para mostrar a tabuada de um número")

numero = parseFloat(prompt("Digite um número para calcular a tabuada:"))
resultado = ""

for (contador = 1; contador <= 10; contador = contador + 1)
{
    produto = numero * contador
    resultado = resultado + `${numero} x ${contador} = ${produto}\n`
}

alert(`${resultado}`)

// L05B) Multiplicar o número informado pelos inteiros de 1 a 10.
