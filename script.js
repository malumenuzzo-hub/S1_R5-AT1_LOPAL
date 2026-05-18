let opcao

do {
    opcao = prompt (
        "--- MENU PRINCIPAL ---\n" +
        "1 - Inserir produto\n" +
        "2 - Listar produtos\n" +
        "3 - Sair\n\n" +
        "Escolha uma opção:"
    );
    switch (opcao) {
        case "1":
            alert("Você escolheu: Inserir produto");
            break;
        case "2":
            alert("Você escolheu: Listar produtos");
            break;
        case "3":
            alert("Sistema encerrado");
            break;
        default:
            alert("Opção inválida! Tente novamente.");
            break;
    }
} while (opcao !== "3");