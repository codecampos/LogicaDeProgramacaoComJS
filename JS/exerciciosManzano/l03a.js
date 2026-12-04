let contador, numero, produto, resultado

alert("Programa para mostrar a tabuada de um número")

numero = parseFloat(prompt("Digite um número para calcular a tabuada:"))
resultado = ""

contador = 1

while (contador <= 10)
{
    produto = numero * contador
    resultado = resultado + `${numero} x ${contador} = ${produto}\n`
    contador = contador + 1
}

alert(`${resultado}`)

// L03A) Multiplicar o número informado pelos inteiros de 1 a 10.
