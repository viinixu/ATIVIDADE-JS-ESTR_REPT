let opcao;

do {
    opcao = Number(prompt("Escolha uma opção:\n1 - Iniciar\n2 - Ajuda\n3 - Sair"));
    
    if (opcao === 1) {
        alert("Jogo/Sistema iniciado!");
    } else if (opcao === 2) {
        alert("Menu de ajuda: Instruções na tela.");
    } else if (opcao !== 3) {
        alert("Opção inválida! Tente novamente.");
    }
    
} while (opcao !== 3);

alert("Programa encerrado.");
