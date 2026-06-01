let total = 0

for(let i = 1; i <= 5; i++){
    let nota = Number(prompt(`Digite a nota ${i}:`));
    total += nota;
}
let media = total / 5
alert(`A média final do aluno é: ${media}`);