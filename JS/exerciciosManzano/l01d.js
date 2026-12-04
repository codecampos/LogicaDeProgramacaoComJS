let tempo, velocidade, distancia, litrosUsados

alert("Programa para calcular o consumo de combustível em uma viagem")

tempo = parseFloat(prompt("Digite o tempo da viagem em horas:"))
velocidade = parseFloat(prompt("Digite a velocidade média em km/h:"))

distancia = tempo * velocidade
litrosUsados = distancia / 12

alert(`Velocidade média: ${velocidade} km/h\nTempo: ${tempo} h\nDistância: ${distancia} km\nCombustível: ${litrosUsados} L`)

// L01D) Calcular a distância e usar o consumo de 12 km por litro.
