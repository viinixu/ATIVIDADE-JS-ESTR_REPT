let num;
let positivos = 0;

do {
    num = Number(prompt("Digite um número (ou 0 para sair):"));

    if (num > 0) {
        positivos++;
    }

} while (num !== 0);

alert(`Quantidade de números positivos digitados: ${positivos}`);