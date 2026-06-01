let num = Number(prompt("DIGITE UM NÚMERO PARA FATORAR:"));
let fator = 1;
let original = num;

while(num > 1){
    fator = fator * num;
    num--;
}

alert(`O fatorial de ${original} é = ${fator}`);