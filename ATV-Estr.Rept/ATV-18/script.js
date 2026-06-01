let resultado = "";
let contador = 0;

for (let i = 1; contador < 10; i += 2) {
    resultado += i + " ";
    contador++;
}

alert(`Os 10 primeiros números ímpares são:\n${resultado}`);
