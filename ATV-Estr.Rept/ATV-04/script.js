let num;
let soma;

while (num !== 0) {
    num = Number(prompt("Digite um número para somar (ou 0 para sair):"));
    soma += num;
}
alert(`A soma total dos números é: ${soma}`);
