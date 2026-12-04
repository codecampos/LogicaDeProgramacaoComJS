let A, B, C

alert("Programa para ver se valores formam um triângulo")

A = parseFloat(prompt("Digite o primeiro valor:"))
B = parseFloat(prompt("Digite o segundo valor:"))
C = parseFloat(prompt("Digite o terceiro valor:"))

if (A < B + C && B < A + C && C < A + B) {
    alert("Formam um triângulo!")
} else {
    alert("Não formam um triângulo :(")
}

/*31) Ler três medidas. Elas formam um triângulo se cada lado for
estritamente menor que a soma dos outros dois.*/
