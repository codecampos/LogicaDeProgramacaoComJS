let a, b, c, resultadoA, resultadoB, resultadoC

alert("Programa para avaliar expressões lógicas")

a = true
b = true
c = false

resultadoA = (a && b) || (a !== b)
resultadoB = (a || b) && (a && c)

resultadoC = (a || (c && b)) !== (a && !b)

alert(`a) ${resultadoA} b) ${resultadoB} c) ${resultadoC}`)

/*39) Avaliar três expressões com A e B verdadeiros e C falso.
a) (A e B) ou (A xou B)
b) (A ou B) e (A e C)
c) A ou C e B xou A e não B
*/
