"use strict";
/*
Estruturas de dados são utilizadas para "juntar" um conjunto de dados/variáveis em um único dado/variável.
Lista: É um conjunto de dados em sequência, pode ter vários tipos de dados em uma única lista e seu tamanho pode
variar ao longo do tempo, começar sem nenhum dado e preencher, voltar a não ter nenhum etc
*/
// // Exemplo 1 lista
// let lista = [1, "texto", true];
// console.log(lista); // Tipagem funciona da mesma forma vista em 02_tipos
// let listaNumeros: number[] = [1, 2, 3.14];
// listaNumeros = [1, 2, 3.14, 1];
// console.log(listaNumeros);
// console.log(listaNumeros[1]); // Esse [número] indica a posição do item na lista
// // Toda lista se inicia na posição 0 e vai aumentando em 1 para cada item na lista.
// // No exemplo a posição 0 tem valor 1, a posição 1 tem valor 2, a posição 2 tem valor 3.14 e a posição 3 tem valor 42
// /*
// Tupla: É uma espécie de lista, mas o tipo de cada item pode ser definido separadamente
// e o seu tamanho é delimitado, não sendo possível acrescentar ou reduzir um item
// */
// // Exemplo 2 tupla
// let tuplaPessoa: [string, number, boolean] = ["Renan", 23, true]; // Não é possível adicionar mais um item
// console.log(tuplaPessoa);
// console.log(tuplaPessoa[0]); // Funciona da mesma forma que listas
// /*
// Dicionário: É um conjunto de dados distribuído em chaves e seus respectivos valores
// seu tamanho é delimitado, pois não há como existir um valor sem uma chave
// */
// // Exemplo 3 dicionário
// let dicionarioPessoa = { nome: "Renan", idade: 23, programador: true };
// console.log(dicionarioPessoa);
// console.log(dicionarioPessoa["programador"]); // Diferente de listas, dicionários exigem a chave para retornar o valor
// /*
// Conjunto: É um conjunto de dados que não há repetição, assim os dados são únicos, é possível acrescentar e remover dados
// */
// // Exemplo 4 conjunto
// let conjunto = new Set([2, 3, 1, 3, 3, 2, 1]);
// conjunto.add(42);
// conjunto.delete(2);
// console.log(conjunto); // Aparece apenas 3,1,42 mostrando que duplicatas foram removidas
// // Não é possível selecionar um item de um conjunto, pois ele não é ordenado, então não funciona um conjunto[numero]
// // E também não funciona um conjunto[valor]
/*
Estruturas de dados podem ser "aninhadas", assim uma lista conter um dicionário, um dicionário conter uma lista etc.
*/
// Exemplo 5 aninhamento de estruturas
// let dicionarioListaRenan = {
//   nome: "Renan",
//   profissão: ["Desenvolvedor", "Analista de Segurança"],
//   idade: 23,
//   numerosDaSorte: [7, 3, 49],
// };
// console.log(dicionarioListaRenan);
// console.log(dicionarioListaRenan["numerosDaSorte"][1]); // Assim é possível pegar o valor de uma chave e sendo uma lista pegar o item 1
// let dicionarioListaMari = {
//   nome: "Mari",
//   profissão: ["Dentista"],
//   idade: 23,
//   numerosDaSorte: null,
// };
// console.log(dicionarioListaMari);
// let listaDicionarios = [dicionarioListaRenan, dicionarioListaMari];
// console.log(listaDicionarios);
// console.log(listaDicionarios[1]["nome"]); // Assim é possível pegar item 1 da lista e no dicionário pegar o valor da chave "nome"
