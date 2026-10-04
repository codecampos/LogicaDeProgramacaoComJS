let aluno, nota1, nota2, nota3, media

alert("Calcule a média do aluno")
aluno = prompt("Digite o nome do aluno")
nota1 = parseFloat(prompt("Digite a primeira nota do aluno (peso1):"))
nota2 = parseFloat(prompt("Digite a segunda nota do aluno (peso2):"))
nota3 = parseFloat(prompt("Digite a terceira nota do aluno (peso3):"))

media = (nota1*2 + nota2*3 + nota3*5)/10
alert(`A media final do aluno ${aluno} é ${media}`)