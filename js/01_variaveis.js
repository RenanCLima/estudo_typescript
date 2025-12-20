"use strict";
/*
Variáveis são escritas utilizando let ou const, JavaScript contém tipagem dinâmica assim sendo possível mudar
o tipo de uma variável durante a execução. TypeScript serve para que com a tipagem estática isso não seja possível

let é utilizado para variáveis mutáveis (variáveis)
const é utilizado para variáveis imutáveis (constantes)

A escrita com tipagem estática do TypeScript exige após o nome da variável um :tipo como por exemplo:
let numero :number = 1;
const texto :string = "texto";
let numeroTexto :number | :string = 3.14 ----> Nesse exemplo a variável permite número e texto
*/
// Exemplo 1 - Variável mudando de string para número
// let exemplo1 = "exemplo1";
// exemplo1 = 1;
// console.log(exemplo1); // É executado, apesar de ser "errado" no TypeScript, pois mudou seu tipo
// Exemplo 2 - Constante tentando mudar de valor
// const exemplo2 = "exemplo2";
// exemplo2 = "exemplo2";
// console.log(exemplo2); // Não é executado, pois uma const pode receber apenas um valor
// Exemplo 3 - Variável mudando de string para número (com tipagem estática)
// let exemplo3: string = "exemplo3";
// exemplo3 = 3;
// console.log(exemplo3); // Não é executado, pois há erro de tipagem devido a tipagem estática (Olhe o tsconfig.json)
// O TypeScript acusa erro em tempo de desenvolvimento e, por padrão, NÃO gera o arquivo JavaScript.
// Se o erro for ignorado ou a compilação for forçada, o JavaScript resultante ainda executa, pois o JS não possui tipagem estática.
// Exemplo 4 - Variável mudando de numero para string com tipagem estática
// let exemplo4: number | string = 4;
// exemplo4 = "exemplo4";
// console.log(exemplo4); // É executado sem nenhum tipo de problema
