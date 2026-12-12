# 📚 Guia de Estudo: `var` vs `let` em JavaScript

Este resumo cobre as principais diferenças entre `var` e `let` em relação a escopo, objeto global, loops, redeclaração, *hoisting* e *Temporal Dead Zone (TDZ)*.

---

## 1. Escopo de Bloco (`Block Scope`)

Variáveis criadas com `let` existem **apenas dentro do bloco `{ ... }`** onde foram declaradas (como um `if`, `for` ou chaves isoladas). Já o `var` ignora blocos e vaza para fora deles (respeitando apenas escopo de função).

```javascript
let x = 10;
if (x == 10) {
    let x = 20; // Cria uma nova variável "x" exclusiva deste bloco 'if'
    console.log(x); // Saída: 20
}
console.log(x); // Saída: 10 (a variável externa não foi alterada)
```

---

## 2. Propriedade do Objeto Global (`window`)

No navegador, variáveis globais criadas com `var` são anexadas automaticamente ao objeto global `window`. Variáveis com `let` não fazem isso, evitando poluir o escopo global.

```javascript
var a = 10;
console.log(window.a); // Saída: 10

let b = 20;
console.log(window.b); // Saída: undefined
```

---

## 3. Comportamento em Loops e Funções Assíncronas (`setTimeout`)

### ❌ O problema com `var`

Como `var` não tem escopo de bloco, existe apenas **uma única variável `i`** compartilhada por todo o loop. O `for` termina antes do `setTimeout` rodar, e todas as funções leem o valor final (`5`).

```javascript
for (var i = 0; i < 5; i++) {
    setTimeout(function () {
        console.log(i); // Saída: 5, 5, 5, 5, 5
    }, 1000);
}
```

### ✅ Solução Moderna com `let` (ES6)

O `let` cria uma **nova cópia independente de `i`** para cada volta do loop.

```javascript
// Forma tradicional
for (let i = 0; i < 5; i++) {
    setTimeout(function () {
        console.log(i); // Saída: 0, 1, 2, 3, 4
    }, 1000);
}

// Forma enxuta com Arrow Function (ES6)
for (let i = 0; i < 5; i++) {
    setTimeout(() => console.log(i), 1000); // Saída: 0, 1, 2, 3, 4
}
```

### 🛠️ Solução Antiga com IIFE (Pré-ES6)

Antes do `let` existir, usava-se uma **IIFE** (*Immediately Invoked Function Expression* — função autoexecutável) para criar um escopo de função a cada volta, salvando o valor de `i` no parâmetro `j`.

```javascript
for (var i = 0; i < 5; i++) {
    (function (j) {
        setTimeout(function () {
            console.log(j); // Saída: 0, 1, 2, 3, 4
        }, 1000);
    })(i);
}
```

---

## 4. Redeclaração de Variáveis

* **`var`:** Permite declarar a mesma variável várias vezes no mesmo escopo sem gerar erros (o que pode causar bugs silenciosos).
* **`let`:** Proíbe redeclarar a mesma variável no mesmo escopo, lançando um `SyntaxError`.

```javascript
// Com var (permitido)
var counter = 0;
var counter; // Não dá erro e mantém o valor 0
console.log(counter); // Saída: 0

// Com let (bloqueado)
let counter = 0;
let counter; // ❌ SyntaxError: Identifier 'counter' has already been declared
```

---

## 5. Hoisting (Içamento) e Temporal Dead Zone (TDZ)

### O que é Hoisting no `let`?

Antes de executar o código, o JavaScript lê o bloco e reserva o nome das variáveis na memória. Porém, diferente do `var` (que nasce como `undefined`), o `let` fica **não inicializado** até que o código chegue na linha da declaração.

### O que é a Temporal Dead Zone (TDZ)?

É o intervalo de tempo/linhas entre o **início do bloco `{`** e a **linha onde a variável `let` é declarada**. Tentar acessar o valor da variável dentro dessa zona gera um `ReferenceError`.

```javascript
{ // ⛔ Início da TDZ para 'counter'
    console.log(counter); // ❌ ReferenceError: Cannot access 'counter' before initialization
    let counter = 10; // ✅ Fim da TDZ
}
```

### Funções dentro da TDZ

Declarar uma função que menciona a variável dentro da TDZ **não gera erro**, desde que a função seja **chamada apenas depois** da variável ser inicializada.

```javascript
{ // ⛔ Início da TDZ para 'message'
    let log = function () {
        console.log(message); // Apenas define a função, ainda não executa
    };

    let message = "Hello!"; // ✅ Fim da TDZ
    log(); // Saída: "Hello!" (executado fora da TDZ)
}
```

### `typeof` dentro da TDZ

O operador `typeof` é seguro para variáveis que **não existem** no código, mas falha se a variável existir no bloco e estiver presa na TDZ (provando que o motor do JavaScript já sabe que ela foi declarada).

```javascript
{ // ⛔ Início da TDZ para 'message'
    console.log(typeof myVar);   // Saída: "undefined" (variável inexistente)
    console.log(typeof message); // ❌ ReferenceError (o JS sabe que ela existe, mas está bloqueada na TDZ)
    let message;                 // ✅ Fim da TDZ
}
```

---

## 📊 Resumo Comparativo Rápido

| Característica | `var` | `let` |
| :--- | :--- | :--- |
| **Escopo** | Função ou Global | Bloco `{ ... }` |
| **Vai para `window`?** | Sim | Não |
| **Permite redeclarar?** | Sim | Não (`SyntaxError`) |
| **Hoisting** | Inicializada como `undefined` | Não inicializada (entra na TDZ) |
