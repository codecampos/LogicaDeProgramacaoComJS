let celsius, fahrenheit, resultado

alert("Programa para mostrar a conversão de Celsius em Fahrenheit")

resultado = ""

for (celsius = 10; celsius <= 100; celsius = celsius + 10)
{
    fahrenheit = (9 * celsius + 160) / 5
    resultado = resultado + `${celsius} °C = ${fahrenheit} °F\n`
}

alert(`${resultado}`)

// L05J) Aumentar a temperatura em 10 °C até chegar a 100 °C.
