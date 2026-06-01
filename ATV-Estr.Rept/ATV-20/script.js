let contador = 0;

for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0) {
        contador++;
    }
}

alert(`O total de números divisíveis por 7 entre 1 e 100 é: ${contador}`);
