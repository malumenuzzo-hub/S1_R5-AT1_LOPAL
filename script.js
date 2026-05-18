let numero
let soma = 0;
let contador = 0;

do {
    numero = Number(prompt("Digite um número (ou 0 para sair):"));
    if (!isNaN(numero) || numero !== 0) {
        soma += numero;      // Acumula a soma: soma = soma + numero
        contador++;          // Incrementa o contador: contador = contador + 1
    
    }
        } while (numero !== 0); // O loop continua enquanto o número digitado não for 0

// Após sair do loop, calcula a média (se pelo menos um número foi digitado)
let media = contador ? soma / contador : 0;

// Mostra os resultados finais
alert(`--- RESULTADO FINAL ---`);
alert(`Quantidade de números digitados: ${contador}`);
alert(`Soma total: ${soma}`);
alert(`Média dos números: ${media.toFixed(2)}`);
   
           