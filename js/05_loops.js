"use strict";
/*
Loops são utilizados para realizar ações de forma repetitiva, há alguns tipos diferentes de loop.
Loop for (utilizado quando você sabe quantas vezes você quer que ocorra a ação):
*/
// Exemplo 1 loop for
// sua escrita é: for (variavelInicial; comparacaoLogica; mudancaVariavelInicial) {ação}
// for (let variavel: number = 0; variavel < 3; variavel++) {
//   console.log(variavel);
// }
// Nesse exemplo, variavelInicial = "variavel" que tem valor 0 inicialmente, a comparação lógica é "variavel"
// ter um valor menor que 3 e a mudança na variável é um incremento de "variavel". A ação por fim é um
// console.log(variavel); assim apresentando o valor da variável no console sempre que o loop é percorrido
// Exemplo 2 loop for...of
// Esse loop é comumente utilizado para percorrer listas/arrays
// sua escrita é: for (variavel of itemVariavel) {ação}
// let listaExemplo2: number[] = [1, 2, 3];
// for (let numero of listaExemplo2) {
//   console.log(numero);
// }
// Nesse exemplo uma lista com 3 valores é percorrida. Esse loop for...of exige uma estrutura de dados
// "percorrível" e para cada item dela realiza a ação determinada.
// let dicionario1Exemplo2 = { nome: "Renan", idade: 23 };
// let dicionario2Exemplo2 = { nome: "Mari", idade: 23 };
// let dicionario3Exemplo2 = { nome: "Rafael", idade: 27 };
// let listaDicionario = [
//   dicionario1Exemplo2,
//   dicionario2Exemplo2,
//   dicionario3Exemplo2,
// ];
// for (let dicionario of listaDicionario) {
//   console.log(dicionario);
// }
// Nesse exemplo uma lista com 3 dicionários é percorrida e em cada loop é listado um item do dicionário no console
// Exemplo 3 loop for...in
// Esse loop é comumente utilizado para percorrer dicionarios/objects
// sua escrita é: for (chaveDicionario in dicionario) {ação}
// let dicionarioExemplo3 = { nome: "Renan", idade: 23, programador: true };
// for (let chave in dicionarioExemplo3) {
//   console.log(`${chave}: ${dicionarioExemplo3[chave]}`); // Percorre o dicionário e mostra no console chave: valor
// }
// Exemplo 4 loop while e loop do...while
// Esse loop é utilizado quando não se sabe exatamente quantas vezes irá se repetir a ação
// sua escrita é: while(comparacaoLogica){ação} -------------- enquanto a comparação lógica for true, o loop funciona
// É importante perceber que pode ser criado um loop infinito, para isso é importante que a comparação mude após cada iteração
// let numeroExemplo4: number = 0;
// while (numeroExemplo4 < 3) {
//   console.log(numeroExemplo4);
//   numeroExemplo4++;
// }
// // Nesse exemplo uma variável com valor 0 é mostrada e tem seu valor aumentado em 1 para cada iteração, quando o valor da variável
// // atinge o valor que torna a comparação lógica false, o loop é encerrado
// numeroExemplo4 = 4;
// while (numeroExemplo4 < 3) {
//   console.log(numeroExemplo4);
//   numeroExemplo4++;
// }
// Nesse exemplo nenhuma iteração é feita, pois a comparação lógica já tem o resultado como false, assim o loop é encerrado antes de começar
// Para que ocorra pelo menos uma iteração, utiliza-se o loop do...while
// sua escrita é: do {ação} while{comparacaoLogica}
// do {
//   console.log(numeroExemplo4);
//   numeroExemplo4++;
// } while (numeroExemplo4 < 3);
// Nesse exemplo é feita uma iteração, mesmo a comparação lógica sendo false, pois a ação ocorre antes no loop
// Exemplo 5 loops aninhados
// Loops assim como estruturas de dados, podem ser aninhados e utilizados em conjunto, um loop dentro de outro loop
// let dicionario1Exemplo3 = { nome: "Renan", idade: 23, programador: true };
// let dicionario2Exemplo3 = { nome: "Mari", idade: 23, programador: false };
// let dicionario3Exemplo3 = { nome: "Rafael", idade: 27, programador: true };
// let listaDicionario = [
//   dicionario1Exemplo3,
//   dicionario2Exemplo3,
//   dicionario3Exemplo3,
// ];
// for (let dicionario of listaDicionario) { // Para cada dicionario em listaDicionario.....
//   for (let chave in dicionario) { // Para cada chave em um dicionario.....
//     console.log(`${chave}: ${dicionario[chave]}`); // Imprime chave: valor
//   }
// }
// Nesse exemplo é feito um loop que percorre uma lista de dicionários e cada dicionário entra em um loop que registra sua chave: valor no console
