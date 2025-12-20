"use strict";
/*
Operadores são utilizados para realizar ações/mudanças com variáveis, seja um cálculo ou a junção de algo etc.
Há diversos operadores e será explicado cada tipo separadamente.

Operadores aritméticos (realiza as operações comuns da matemática):
+ adição
- subtração
* multiplicação
/ divisão
% módulo/resto
** exponenciação/elevado
++ incremento(mais 1 unidade)
-- decremento(menos 1 unidade)
*/
// Exemplo 1 operadores aritméticos
// let numeroA: number = 10;
// console.log("Valor de numeroA é: ", numeroA);
// let numeroB: number = 5;
// console.log("Valor de numeroB é: ", numeroB);
// let somaAB: number = numeroA + numeroB;
// console.log(`A soma de numeroA + numeroB é: ${somaAB}`); // Isso é uma "template string", em uma string consegue colocar o valor de uma variável como string
// let subtracaoBA: number = numeroB - numeroA;
// console.log(`A subtração de numeroB - numeroA é: ${subtracaoBA}`);
// let multiplicacaoBA: number = numeroB * numeroA;
// console.log(`A multiplicação de numeroB * numeroA é: ${multiplicacaoBA}`);
// let divisaoAB: number = numeroA / numeroB;
// console.log(`A divisão de numeroA / numeroB é: ${divisaoAB}`);
// let restoAB: number = numeroA % numeroB;
// console.log(`O resto da divisão de numeroA % numeroB é: ${restoAB}`);
// let exponenciacaoAB: number = numeroA ** numeroB;
// console.log(`A exponenciacao de numeroA ** numeroB é: ${exponenciacaoAB}`);
// let incrementoA: number = ++numeroA;
// console.log(`O incremento de numeroA é: ${incrementoA}`); // Incremento e decremento alteram o valor da variável, no caso agora numeroA tem valor 11
// let decrementoB: number = --numeroB;
// console.log(`O decremento de numeroB é: ${decrementoB}`); // Agora numeroB tem valor 4
/*
Operadores de atribuição (realiza operações E atribuem o valor à variável)
Funciona parecido com o incremento e decremento, alterando o valor da variável e assimilando seu novo valor a ela:
= atribuição
+= adição
-= subtração
*= multiplicação
/= divisão
%= módulo/resto
**= exponenciação/elevado
*/
// Exemplo 2 operadores de atribuição
// let numeroX: number = 1; // a variável utiliza o operador de atribuição para salvar o seu valor em memória
// console.log(`Valor de numeroX é: ${numeroX}`);
// let numeroY: number = 2;
// console.log(`Valor de numeroY é: ${numeroY}`);
// numeroY += numeroX; // o valor de numeroY é somado com o valor de numeroX e a variável numeroY recebe esse novo valor
// console.log(`Novo valor de numeroY é: ${numeroY}`);
// numeroY **= numeroY; // o valor de numeroY é elevado com o valor de numeroY e a variável numeroY recebe esse novo valor
// console.log(`Novo valor de numeroY é: ${numeroY}`);
// numeroY -= numeroY; // o valor de numeroY é subtraido com o valor de numeroY e a variável numeroY recebe esse novo valor
// console.log(`Novo valor de numeroY é: ${numeroY}`);
// É possível realizar todas as operações aritméticas igual essas realizadas, mas não irei estender com todos os exemplos
/*
Operadores relacionais (realiza operações que o resultado é um valor booleano (true ou false))
Funciona para comparar valores e gerar um valor booleano, funcionam para diversos tipos, quando números avaliam
o número e seu tipo (dependendo da comparação) e no caso de string, pode comparar a ordem alfabética etc:
== igualdade
!= desigualdade/diferente
=== igualdade estrita (igualdade em tipo e valor)
!== desigualdade estrita (diferente em tipo e valor)
< menor que
<= menor ou igual
> maior que
>= maior ou igual
*/
// Exemplo 3 operadores relacionais
// let numeroUm: number = 1;
// console.log(`Valor de numeroUm é: ${numeroUm}`);
// let numeroDois: number = 2;
// console.log(`Valor de numeroDois é: ${numeroDois}`);
// let numeroUmTexto: string = "1";
// console.log(`Valor de numeroUmTexto é: ${numeroUmTexto}`);
// console.log(
//   `Booleano de numeroUm == numeroUmTexto é: ${numeroUm == numeroUmTexto}`
// ); // true ---- olhe o tsconfig.json e altere o "noEmitOnError" para false e veja que retorna true
// console.log(`Booleano de numeroUm != numeroDois é: ${numeroUm != numeroDois}`); // true
// console.log(
//   `Booleano de numeroUm === numeroUmTexto é: ${numeroUm === numeroUmTexto}`
// ); // false ---- olhe o tsconfig.json e altere o "noEmitOnError" para false e veja que retorna false
// console.log(
//   `Booleano de numeroUm !== numeroUmTexto é: ${numeroUm !== numeroUmTexto}`
// ); // true ---- olhe o tsconfig.json e altere o "noEmitOnError" para false e veja que retorna true
// console.log(`Booleano de numeroUm < numeroDois é: ${numeroUm < numeroDois}`); // true
// console.log(
//   `Booleano de numeroUm <= numeroUmTexto é: ${numeroUm <= numeroUmTexto}`
// ); // true ---- olhe o tsconfig.json e altere o "noEmitOnError" para false e veja que retorna true
// console.log(
//   `Booleano de numeroUm > numeroUmTexto é: ${numeroUm > numeroUmTexto}`
// ); // false ---- olhe o tsconfig.json e altere o "noEmitOnError" para false e veja que retorna false
// console.log(
//   `Booleano de numeroDois >= numeroUmTexto é: ${numeroDois >= numeroUmTexto}`
// ); // true ---- olhe o tsconfig.json e altere o "noEmitOnError" para false e veja que retorna true
/*
Operadores lógicos (realiza duas ou mais operações relacionais e o resultado é um valor booleano (true ou false))
Funciona para comparar dois ou mais valores e gerar um valor booleano, funciona utilizando os operadores
relacionais em conjunto:
&& AND lógico (E)
|| OR lógico (OU)
! NOT lógico (NÃO)
*/
// Exemplo 4 operadores lógicos
// let numeroTres: number = 3;
// console.log(`Valor de numeroUm é: ${numeroTres}`);
// let numeroQuatro: number = 4;
// console.log(`Valor de numeroUm é: ${numeroQuatro}`);
// let comparacao1: boolean = numeroTres < numeroQuatro; // true
// console.log(`Valor de numeroTres < numeroQuatro é: ${comparacao1}`);
// let comparacao2: boolean = numeroTres === numeroQuatro; //false
// console.log(`Valor de numeroTres === numeroQuatro é: ${comparacao2}`);
// let comparacaoE: boolean = comparacao1 && comparacao2; // false, pois é um E, então se alguma condição não é satisfeita, o retorno é false
// console.log(`Valor de comparacao1 && comparacao2 é: ${comparacaoE}`);
// let comparacaoOu: boolean = comparacao1 || comparacao2; // true, pois é um OU, então se alguma condição é satisfeita, o retorno é true
// console.log(`Valor de comparacao1 || comparacao2 é: ${comparacaoOu}`);
// let comparacaoNot: boolean = !comparacaoE; // true, pois o NOT inverte o valor booleano do resultado esperado
// console.log(`Valor de ! comparacaoE é: ${comparacaoNot}`);
