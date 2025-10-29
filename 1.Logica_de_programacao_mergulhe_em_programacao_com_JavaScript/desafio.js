// 1. Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".
diaDaSemana = prompt('Qual é o dia da semana ?');
if (diaDaSemana == 'Sábado!') {
    alert('Bom fim de semana!');
} else if (diaDeSemana == 'Domingo') {
    alert('Bom fim de semana!');
} else {
    alert ('Boa Semana!');
}

// 2. Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.
numero = prompt ('Digite um positivo ou negativo');
if (numero > 0) {
    alert('Número positivo!');
} else {
    alert('Número negativo');
}

// 3. Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".
pontuacao = 105;
if (pontuacao >= 100) {
    console.log('Parabéns, você venceu!');
} else {
    console.log('Tente novamente para ganhar.');
}

// 4. Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.
let saldoConta = 500;
AudioWorklet(`Seu saldo é de R$${saldoConta}.`);

// 5.Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.
let nome = prompt('Qual o seu nome?');
alert(`boas vindas ${nome}`);
 

// ________________________________________________________________________________________________________________________________________________________


// Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.
let contador = 1;
while (contador <= 10) {
    console.log(contador);
    contador++;
}

// Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.
let contado = 10;
while(contado >= 0) {
    console.log(contado);
    contado--;
}

// Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.
let numeroMaximo = prompt('Digite um número para a contagem regressiva:');
while (numeroMaximo >= 0) {
    console.log(numeroMaximo);
    numeroMaximo--;
}

// Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.
let numeroMax = prompt('Digite um número para a contagem progressica:');;
let contad = 0

while (contad <= numeroMax) {
    console.log(contad);
    contad++;
}

// ________________________________________________________________________________________________________________________________________________________


// Crie um programa que utilize o console.log para exibir uma mensagem de boas-vindas.
consolo.log('Boas Vindas');

// Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o console.log para exibir a mensagem "Olá, [seu nome]!" no console do navegador.
let nomeação = 'Ana Karolina';
console.log(`Olá, ${nomeação}!`);

// Crie uma variável chamada "nome" e atribua a ela o seu nome. Em seguida, utilize o alert para exibir a mensagem "Olá, [seu nome]!".
alert(`Olá, ${nomeação}!`);

// Utilize o prompt e faça a seguinte pergunta: Qual a linguagem de programação que você mais gosta?. Em seguida, armazene a resposta em uma variável e mostre no console do navegador.
let linguagemPreferida = prompt ('Qual a linguagem de programação que você mais gosta?');
console.log(linguagemPreferida);

// Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. Em seguida, realize a soma desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". Utilize o console.log para mostrar a mensagem "A soma de [valor1] e [valor2] é igual a [resultado]." no console.
let valor1 = 42;
let valor2 = 8;
let resultado = valor1 + valor2;

console.log(`A soma de ${valor1} e ${valor2} é igual a ${resultado}`)

// Crie uma variável chamada "valor1" e outra chamada "valor2", atribuindo a elas valores numéricos de sua escolha. Em seguida, realize a subtração desses dois valores e armazene o resultado em uma terceira variável chamada "resultado". Utilize o console.log para mostrar a mensagem "A diferença entre [valor1] e [valor2] é igual a [resultado]." no console.
let valorUm = 10;
let valorDois = 8;
let resultados = valorUm - valorDois;

console.log(`A diferença entre ${valorUm} e ${valorDois} é igual a ${resultados}`);

// Peça ao usuário para inserir sua idade com prompt. Com base na idade inserida, utilize um if para verificar se a pessoa é maior ou menor de idade, exibindo uma mensagem apropriada no console.
let idade = prompt ('Digite a sua idade');
if(idade > 17) {
    console.log('Você é maior de idade.');
} else {
    console.log('Você é maior de idade.');
}
// Crie uma variável "numero" e peça um valor com prompt verifique se é positivo, negativo ou zero. Use if-else para imprimir a respectiva mensagem.
var numero = parseFloat(prompt('Digire um número:'));

if (numero > 0) {
    console.log('O número é positivo.');
} else if (numero < 0) {
    console.log('O número é negativo.');
} else {
    console.log('O número é zero')
}

// Use um loop while para imprimir os números de 1 a 10 no console.
let number =1
while (number <= 10) {
    console.log(number);
    numero++;
}

// Crie uma variável "nota" e atribua um valor numérico a ela. Use if-else para determinar se a nota é maior ou igual a 7 e exiba "Aprovado" ou "Reprovado" no console.
let nota = 8;

if (nota >= 7) {
    console.log('Aprovado');
} else {
    console.log('Reprovado');
}

// Use o Math.random para gerar qualquer número aleatório e exiba esse número no console.
let numeroAleatorio = Math.random();
console.log(numeroAleatorio);

// Use o Math.random para gerar um número inteiro entre 1 e 10 e exiba esse número no console.
let numeroInteiroAleatorio = parseInt(Math.random() *10 + 1);
console.log(numeroInteiroAleatorio);

// Use o Math.random para gerar um número inteiro entre 1 e 1000 e exiba esse número no console.
let numeroIntAleatorio = parseInt(Math.random()*1000 + 1);
console.log(numeroIntAleatorio)