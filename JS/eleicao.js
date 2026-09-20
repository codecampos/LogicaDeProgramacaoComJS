let eleitores, brancos, nulos, validos

alert("Programa para calcular percentual de cada tipo de voto em relação ao número total de eleitores")
eleitores = parseInt(prompt("Digite o total de eleitores do município:"))
brancos = parseInt(prompt("Digite o total de votos brancos"))
nulos = parseInt(prompt("Digite o total de votos nulos:"))
validos = parseInt(prompt("Digite o total de votos validos:"))

brancos = (brancos/eleitores)*100
nulos = (nulos/eleitores)*100
validos = (validos/eleitores)*100

alert(`O total de eleitores do município foi ${eleitores}, de votos brancos foi %${brancos}, de votos nulos %${nulos} e de votos validos foi de %${validos}`)

/*8) Escreva um algoritmo para ler o número total de eleitores de um município, o número de votos
brancos, nulos e válidos. Calcular e escrever o percentual que cada um representa em relação ao total
de eleitores(Faccat).*/