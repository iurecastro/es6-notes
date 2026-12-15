# 📚 Guia de Estudo: Rest Parameters (`...args`) em JavaScript (ES6)

Este resumo explica como usar os **Rest Parameters** (parâmetros rest) no ES6 para agrupar um número indefinido de argumentos em um array real, além de mostrar seu uso em Arrow Functions e funções dinâmicas.

---

## 1. Sintaxe e Regra Principal

Um parâmetro *rest* é prefixado com três pontos (`...`) e permite representar um número indefinido de argumentos como um **Array**.

* **Regra obrigatória:** O parâmetro *rest* **deve ser sempre o último** na lista de parâmetros da função. Colocá-lo no início ou no meio gera um `SyntaxError`.

```javascript
// ✅ Correto: '...args' é o último parâmetro
function fn(a, b, ...args) {
    // 'a' recebe o 1º argumento
    // 'b' recebe o 2º argumento
    // 'args' recebe todos os argumentos restantes dentro de um Array
}

// ❌ Erro: o parâmetro rest não pode ter outros parâmetros depois dele
/*
function fnError(a, ...rest, b) {
    // Uncaught SyntaxError: Rest parameter must be last formal parameter
}
*/
```

---

## 2. Exemplos Práticos

### Exemplo 1: Somando uma quantidade indefinida de números
Como `args` é um array padrão do JavaScript, podemos percorrê-lo facilmente com o loop `for...of`.

```javascript
{
    function sum(...args) {
        let total = 0;
        for (const a of args) {
            total += a;
        }
        return total;
    }

    let result = sum(1, 2, 3);
    console.log(result); // Saída: 6
}
```

### Exemplo 2: Filtrando e somando apenas números (com métodos de Array)
Diferente do antigo objeto `arguments` (que era apenas um objeto parecido com array), um parâmetro *rest* é uma instância real de `Array`, permitindo usar métodos como `.filter()`, `.reduce()`, `.map()` e `.sort()` diretamente.

```javascript
{
    function sumNumbers(...args) {
        return args
            .filter(function (e) {
                return typeof e === 'number';
            })
            .reduce(function (prev, curr) {
                return prev + curr;
            });
    }

    let result = sumNumbers(10, 'Hi', null, undefined, 50);
    console.log(result); // Saída: 60 (ignora 'Hi', null e undefined)
}
```

### Exemplo 3: Combinando parâmetros normais com Rest Parameters
Você pode capturar argumentos específicos nos primeiros parâmetros e agrupar todo o restante no parâmetro *rest*.

```javascript
// Filtra os argumentos com base no tipo informado no primeiro parâmetro
function filterBy(type, ...args) {
    return args.filter(function (e) {
        return typeof e === type;
    });
}

console.log(filterBy('number', 50, 'test', 45, 89, null, undefined)); // Saída: [50, 45, 89]
console.log(filterBy('string', 50, 'test', 45, 'ES6'));             // Saída: ['test', 'ES6']
```

---

## 3. Rest Parameters em Arrow Functions

As *Arrow Functions* (`=>`) **não possuem** o objeto nativo `arguments`. Portanto, se você precisar capturar uma quantidade dinâmica de argumentos dentro de uma *Arrow Function*, o uso de *Rest Parameters* é obrigatório.

```javascript
const combine = (...args) => {
    return args.reduce(function (prev, curr) {
        return prev + ' ' + curr;
    });
};

let message = combine('JavaScript', 'Rest', 'Parameters');
console.log(message); // Saída: "JavaScript Rest Parameters"
```

---

## 4. Rest Parameters em Funções Dinâmicas (`new Function`)

O JavaScript também permite utilizar a sintaxe de *Rest Parameters* ao criar funções dinamicamente através do construtor `Function`.

```javascript
var showNumbers = new Function('...numbers', 'console.log(numbers)');

showNumbers(1, 2, 3); // Saída: [1, 2, 3]
```

---

## 📊 Resumo: `Rest Parameters` vs `arguments`

| Característica | Rest Parameters (`...args`) | Objeto `arguments` (Antigo) |
| :--- | :--- | :--- |
| **Tipo de dado** | Array real (`Array`) | Objeto *Array-like* (não tem `.filter`, `.map`, etc.) |
| **O que captura?** | Apenas os argumentos restantes | Todos os argumentos passados à função |
| **Funciona em Arrow Functions?** | ✅ Sim | ❌ Não |
