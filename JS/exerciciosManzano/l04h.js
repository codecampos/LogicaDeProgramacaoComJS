let nome, largura, comprimento, area, areaTotal, resposta

alert("Programa para calcular a área total de uma residência")

areaTotal = 0

do
{
    nome = prompt("Digite o nome do cômodo:")
    largura = parseFloat(prompt("Digite a largura do cômodo:"))
    comprimento = parseFloat(prompt("Digite o comprimento do cômodo:"))

    area = largura * comprimento
    areaTotal = areaTotal + area

    alert(`Área do cômodo ${nome}: ${area} m²`)

    resposta = prompt("Deseja calcular outro cômodo? (SIM/NAO)")
}
while (resposta == "SIM")

alert(`A área total da residência é ${areaTotal} m²`)

// L04H) Acumular as áreas dos cômodos enquanto a resposta for SIM.
