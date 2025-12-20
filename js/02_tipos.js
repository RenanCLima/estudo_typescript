"use strict";
/*
Tipos são utilizados para definir o que uma variável, retorno de função etc será. Assim impedindo uma entrada inválida
e também sendo mais seguro como um todo. O tipo de algum item pode ser verificado utilizando o typeof

IMPORTANTE:
- TypeScript verifica tipos apenas em tempo de ----desenvolvimento----
- Em tempo de execução, quem existe é o JavaScript
- O operador typeof é do JavaScript, não do TypeScript

tipos básicos:
string: Para textos (ex: "olá").
number: Para números inteiros e decimais (ex: 10, 3.14).
boolean: Para true ou false.
null: Ausência intencional de valor
*/
// Exemplo 1 - Variável com o tipo string
// let exemplo1: string = "exemplo1";
// exemplo1 = "EXEMPLO1";
// console.log(exemplo1); // Não ocorre erro em mudar a variável, se manter o mesmo tipo
// console.log(typeof exemplo1);
// Exemplo 2 - Variável com o tipo number
// let exemplo2: number = 10;
// exemplo2 = 3.15;
// console.log(exemplo2); // Não ocorre erro em mudar de inteiro para float, o TypeScript utiliza number
// console.log(typeof exemplo2);
// // Exemplo 3 - Variável com o tipo boolean
// let exemplo3: boolean = true;
// exemplo3 = false;
// console.log(exemplo3);
// console.log(typeof exemplo3);
// Exemplo 4 - Variável com o tipo null ou string
// let exemplo4: null | string = null;
// console.log(exemplo4);
// console.log(typeof exemplo4); // o retorno "object" é um bug histórico do JavaScript mantido por compatibilidade.
// exemplo4 = "RenanClima";
// console.log(exemplo4);
// console.log(typeof exemplo4); // null é usado quando se quer indicar ausência intencional de valor
// Exemplo 5 - Variável sem nenhum tipo
// let exemplo5 = null;
// console.log(typeof exemplo5);
// exemplo5 = 3.14;
// console.log(typeof exemplo5);
// exemplo5 = "RenanClima";
// console.log(typeof exemplo5); // quando não é definido algum tipo, o seu tipo é definido
// em tempo de execução e pode ser alterado sem gerar nenhum tipo de erro do TypeScript
