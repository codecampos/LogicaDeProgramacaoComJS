let time01, time02, gols01, gols02

alert("Programa para mostrar o vencedor de uma partida")

time01 = prompt("Digite o nome do primeiro time:")
gols01 = parseInt(prompt(`Digite quantos gols o time ${time01} marcou:`))
time02 = prompt("Digite o nome do segundo time:")
gols02 = parseInt(prompt(`Digite quantos gols o time ${time02} marcou:`))

if (gols01 > gols02)
{
    alert(`O vencedor foi ${time01}`)
}
else if (gols02 > gols01)
{
    alert(`O vencedor foi ${time02}`)
}
else
{
    alert("EMPATE")
}

// 32) Ler os nomes e os gols dos dois times e mostrar o vencedor ou indicar empate.
