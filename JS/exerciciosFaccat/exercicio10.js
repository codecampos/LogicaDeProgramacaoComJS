let custoFabrica, distribuidor, impostos, resultado

alert("Programa para calcular custo de fabricar um carro")

custoFabrica = parseFloat(prompt("Digite o custo de fábrica:"))

distribuidor = custoFabrica * (28 / 100)
impostos = custoFabrica * (45 / 100)

resultado = custoFabrica + distribuidor + impostos

alert(`O valor do carro foi de R$${resultado}`)

/*10) O custo de um carro novo ao consumidor é a soma do custo de fábrica com a porcentagem do
distribuidor e dos impostos (aplicados ao custo de fábrica). Supondo que o percentual do distribuidor
seja de 28% e os impostos de 45%, escrever um algoritmo para ler o custo de fábrica de um carro,
calcular e escrever o custo final ao consumidor (Faccat).*/