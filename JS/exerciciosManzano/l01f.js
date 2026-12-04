let valorA, valorB, auxiliar

alert("Programa para trocar os valores de duas variáveis")

valorA = prompt("Digite o valor de A:")
valorB = prompt("Digite o valor de B:")

auxiliar = valorA
valorA = valorB
valorB = auxiliar

alert(`A = ${valorA} B = ${valorB}`)

// L01F) Guardar A em uma variável auxiliar antes de fazer a troca.
