let num = 1;
let negativos = 0;

while (num !== 0) {
    num = Number(prompt("Digite um número (ou 0 para sair):"));
    if (num < 0) {
        negativos++;
    }
}

alert(`Quantidade de números negativos digitados: ${negativos}`);
