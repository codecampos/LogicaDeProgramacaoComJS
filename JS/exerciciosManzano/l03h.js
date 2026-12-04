let celsius, fahrenheit, resultado

alert("Programa para mostrar a conversão de Celsius em Fahrenheit")

resultado = ""
celsius = 10

while (celsius <= 100)
{
    fahrenheit = (9 * celsius + 160) / 5
    resultado = resultado + `${celsius} °C = ${fahrenheit} °F\n`
    celsius = celsius + 10
}

alert(`${resultado}`)

// L03H) Aumentar a temperatura em 10 °C até chegar a 100 °C.
