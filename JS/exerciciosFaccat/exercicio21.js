let horaInicio, horaFim, duracao

alert("Programa para calcular duração em horas de um jogo em xadrez")

horaInicio = parseInt(prompt("Digite a hora de início da partida:"))

horaFim = parseInt(prompt("Digite a hora do fim da partida"))

if (horaFim > horaInicio)
{
    duracao = horaFim - horaInicio
}
else
{
    duracao = (24 - horaInicio) + horaFim
}

alert(`A duração do jogo foi de ${duracao} horas`)

/*21) Ler a hora de início e a hora de fim de um jogo de Xadrez (considere apenas horas inteiras, sem os
minutos) e calcule a duração do jogo em horas, sabendo-se que o tempo máximo de duração do jogo é
de 24 horas e que o jogo pode iniciar em um dia e terminar no dia seguinte*/