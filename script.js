let numero = (prompt("Digite um número"));
alert ("A tabuada desse número até o 10 é ")
let resultado = "";
for (let i = 1; i <= 10; i = i + 1) {
    let calculo = numero * i
    resultado += `${numero} * ${i} = ${calculo}\n`
    
} 

alert (`A tabuada do ${numero} é \n${resultado}`)