# 📚 Guia de Estudo: Escopo, Objeto Global e Redeclaração (`var` vs `let`)

Este resumo aborda o funcionamento do escopo de função vs. escopo de bloco, o acesso pelo objeto global `window` e as regras de redeclaração de variáveis em JavaScript.

---

## 1. Escopo Global e Escopo de Função (`Function Scope`)

* **Variável Global:** Declarada fora de qualquer função ou bloco, fica acessível em todo o código.
* **Escopo de Função (`var`):** Variáveis criadas com `var` dentro de uma função ficam presas **apenas dentro daquela função** e não podem ser acessadas de fora.

```javascript
// Escopo global: acessível por qualquer função
var globalCounter;

function increase() {
    // Escopo local (de função): só existe dentro de increase()
    var localCounter = 10;
}

console.log(localCounter); // ❌ ReferenceError: localCounter is not defined
```

*(Nota: No seu código de estudo, se `var counter;` foi declarada no topo do arquivo, a variável interna `var counter = 10;` cria uma nova variável local dentro da função, enquanto o `console.log(counter)` externo imprime `undefined` — o valor da variável global).*

---

## 2. Escopo de Bloco (`Block Scope`) em Loops

Em JavaScript, um bloco é delimitado por um par de chaves `{ ... }`, como em estruturas `if` e `for`.

```javascript
if (condition) {
    // Dentro de um bloco (escopo local para let/const)
}
// Fora do bloco

for (...) {
    // Dentro de um bloco (inclui a declaração nos parênteses para let)
}
// Fora do bloco
```

### ❌ Com `var` (Vaza do bloco)
O `var` ignora as chaves `{}` do `for`. Como o incremento `i++` roda antes da última verificação (`5 < 5`), o loop termina e a variável `i` continua existindo fora dele valendo `5`.

```javascript
for (var i = 0; i < 5; i++) {
    console.log("Inside the loop: ", i);
    /* Saída:
        Inside the loop: 0
        Inside the loop: 1
        Inside the loop: 2
        Inside the loop: 3
        Inside the loop: 4
    */
}

// 'i' continua acessível fora do loop e guarda o último incremento
console.log("Outside the loop: ", i); // Saída: Outside the loop: 5
```

### ✅ Com `let` (Respeita o bloco)
O `let` cria um escopo fechado para a instrução `for` inteira (incluindo os parênteses). Quando o loop acaba, a variável `i` é destruída.

```javascript
for (let i = 0; i < 5; i++) {
    console.log("Inside the loop: ", i);
    /* Saída:
        Inside the loop: 0
        Inside the loop: 1
        Inside the loop: 2
        Inside the loop: 3
        Inside the loop: 4
    */
}

console.log("Outside the loop: ", i); // ❌ Uncaught ReferenceError: i is not defined
```

---

## 3. Propriedades do Objeto Global (`window`)

No navegador, variáveis globais declaradas com `var` são adicionadas automaticamente como propriedades do objeto `window`. Variáveis declaradas com `let` não são anexadas ao `window`.

```javascript
// Com var: vira propriedade de window
var counter = 0;
console.log(window.counter); // Saída: 0

// Com let: não é adicionado ao objeto global
let otherCounter = 0;
console.log(window.otherCounter); // Saída: undefined
```

*(Atenção à grafia: o objeto global do navegador se chama **`window`** no singular. Se escrever `windows.counter`, o navegador gera `ReferenceError: windows is not defined`).*

---

## 4. Redeclaração de Variáveis

* **Com `var`:** O JavaScript permite redeclarar a mesma variável no mesmo escopo. Se a segunda declaração não tiver atribuição (`=`), o motor do JS ignora a linha e mantém o valor anterior na memória.
* **Com `let`:** Redeclarar a mesma variável no mesmo escopo é proibido e gera um erro de sintaxe antes mesmo de o código rodar.

```javascript
// Exemplo 1: Redeclaração com var (permitida)
var counter = 10;
var counter; // Sem sinal de '=', o JS ignora e mantém o valor 10
console.log(counter); // Saída: 10

// Exemplo 2: Redeclaração com let (bloqueada)
let score = 10;
let score; // ❌ SyntaxError: Identifier 'score' has already been declared
console.log(score);
```

---

## 📊 Resumo Geral

| Conceito | `var` | `let` |
| :--- | :--- | :--- |
| **Escopo em `function`** | Fica presa na função | Fica presa na função |
| **Escopo em `if` / `for`** | Vaza para fora do bloco `{}` | Fica presa dentro do bloco `{}` |
| **Objeto `window`** | É adicionada (`window.x`) | Não é adicionada (`undefined`) |
| **Redeclaração** | Permitida (mantém o valor anterior) | Proibida (`SyntaxError`) |
