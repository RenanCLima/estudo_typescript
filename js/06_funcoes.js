"use strict";
/*
Funções são utilizados para realizar ações de forma reutilizável, assim sendo possível
reutilizá-las em diversos momentos do código

A escrita de uma função normal é da seguinte forma:
function nomeFuncao(parametro){ação}

Funções podem ter ou não parâmetros e podem ou não ter algum retorno
Parâmetros são colocados quando a função é utilizada no espaço entre parênteses da chamada
Retorno é se a função terá algum tipo de conteúdo a ser "retornado", por exemplo em uma variável
*/
// Exemplo 1 função com parâmetro e retorno
// function exemplo1(nome: string): string {
//   return `Seja bem-vindo, ${nome}!`;
// }
// let respostaExemplo1: string = exemplo1("Renan"); // O parâmetro é colocado quando a função é utilizada, nesse exemplo a string "Renan"
// // O retorno da função é atribuído à variável respostaExemplo1
// console.log(respostaExemplo1); // Imprime o conteúdo retornado pela função exemplo1("Renan")
// // Exemplo 2 função sem parâmetro e sem retorno
// function exemplo2() {
//   let exemplo2: string = "Seja bem-vinda Mariana!";
//   console.log(exemplo2);
// }
// let respostaExemplo2 = exemplo2(); // Para chamar a função, não coloca nenhum parâmetro, então não é colocado nada entre os parênteses
// // Por ter um console.log na própria função, no console aparece o texto apenas chamando a função
// console.log(respostaExemplo2); // Gera um retorno "undefined", pois a função foi criada sem retorno, a ação só ocorre, não gera
// nenhum tipo de dado para ser salvo em alguma variável, diferente da função exemplo1
/*
Função Anônima (Arrow Function)
Muito comum seu uso, funciona exatamente igual uma função normal, com a diferença que pode ser atribuída a uma variável e
também pode ser utilizada como parâmetro para alguma função.

A escrita de uma arrow function (escrita mais "moderna" de uma função anônima) é da seguinte forma:
variavelQueRecebeFuncao = (parametro) => {}
*/
// Exemplo 3 arrow function
// const somaExemplo3 = (a: number, b: number): number => {
//   return a + b;
// }; // Constante que retorna a soma de 2 parâmetros numerais
// const resultadoExemplo3 = (parametro: number | string): string => {
//   console.log(parametro);
//   return `Seu resultado é: ${parametro}`; // Constante que imprime no console o parâmetro e retorna esse texto
// };
// let resultado = resultadoExemplo3(somaExemplo3(2, 2)); // Variável que chama as 2 funções e atribui o retorno como valor
// console.log(resultado); // impressão no console do retorno da função resultadoExemplo3
