
let limite = Number(prompt("Digite um número:"));
let resultado = "";

for (let i = 1; i <= limite; i++) {
    resultado += i + " ";
}

alert(`Contagem de 1 até ${limite}:\n${resultado}`);
