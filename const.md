# 📚 Guia de Estudo: Constantes (`const`) em JavaScript (ES6)

Este guia aborda como declarar constantes com `const`, suas regras de imutabilidade e como elas se comportam com objetos, arrays e estruturas de repetição (`for` e `for...of`).

---

## 1. Declaração e Regras Básicas

* **Convenção de nomenclatura:** Por convenção, constantes que guardam valores fixos são escritas em letras maiúsculas (`UPPER_SNAKE_CASE`).
* **Inicialização obrigatória:** Diferente de `var` e `let`, você **deve** atribuir um valor no momento em que declara uma constante.
* **Sem reatribuição:** Uma vez definida, a variável não pode receber um novo valor através do operador `=`.

```javascript
// Sintaxe padrão
const CONSTANT_NAME = "valor";

// Comparação com let (permite reatribuição)
let a = 10;
a = 20;
a = a + 5;
console.log(a); // Saída: 25

// Com const (bloqueia reatribuição)
const RATE = 0.1;
RATE = 0.2; // ❌ TypeError: Assignment to constant variable.

// Erro ao declarar sem valor inicial
// const RED; // ❌ Uncaught SyntaxError: Missing initializer in const declaration
```

---

## 2. `const` com Objetos e `Object.freeze()`

A palavra-chave `const` protege a **referência** (o endereço do objeto na memória), e não o seu conteúdo interno.

### Alterando propriedades vs. Reatribuindo o objeto
Você pode modificar, adicionar ou remover propriedades internas livremente, mas não pode substituir o objeto inteiro por outro.

```javascript
const person = { age: 20 };

// ✅ Permitido: altera apenas a propriedade interna do mesmo objeto
person.age = 30;
console.log(person.age); // Saída: 30

// ❌ Proibido: tenta apontar a constante para um novo objeto na memória
person = { age: 40 }; // Uncaught TypeError: Assignment to constant variable.
```

### Tornando o objeto imutável com `Object.freeze()`
Para impedir que as propriedades de um objeto sejam modificadas, usa-se `Object.freeze()`.

* **Modo Padrão (*Sloppy Mode*):** A tentativa de alteração falha silenciosamente (o valor não muda, mas nenhum erro é exibido).
* **Modo Estrito (`"use strict"`):** Lança um `TypeError` explícito ao tentar modificar o objeto.

```javascript
"use strict"; // Ativa o modo estrito para exibir o erro

const frozenPerson = Object.freeze({ age: 20 });
frozenPerson.age = 30; // ❌ Uncaught TypeError: Cannot assign to read only property 'age' of object '#<Object>'
console.log("Person age is: ", frozenPerson.age); // Continua sendo 20
```

### ⚠️ Atenção: `Object.freeze()` é raso (*Shallow Freeze*)
O `Object.freeze()` congela apenas o **primeiro nível** do objeto. Se houver outro objeto aninhado dentro dele, as propriedades internas ainda poderão ser alteradas.

```javascript
const company = Object.freeze({
    name: "ABC Company",
    address: {
        street: "North 1st street",
        city: "San Jose",
        state: "CA",
        postcode: "123456"
    }
});

// ✅ Funciona! O objeto 'address' interno não foi congelado
company.address.country = "USA";
console.log(company.address.country); // Saída: "USA"
```

---

## 3. `const` com Arrays

Assim como nos objetos, declarar um array com `const` impede que você substitua o array por outro (`colors = []`), mas permite usar métodos que modificam os itens internos (`push`, `pop`, `splice`, etc.).

```javascript
const colors = ['red'];
console.log(colors); // ['red']

colors.push('green'); // Adiciona ao final
console.log(colors); // ['red', 'green']

colors.push('blue');  // Adiciona ao final
console.log(colors); // ['red', 'green', 'blue']

colors.pop();         // Remove o último item ('blue')
console.log(colors); // ['red', 'green']

colors.pop();         // Remove o último item ('green')
console.log(colors); // ['red']

// ❌ Erro: tenta reatribuir a constante para um novo array vazio
colors = []; // Uncaught TypeError: Assignment to constant variable.
```

---

## 4. `const` em Loops (`for...of` vs. `for` tradicional)

### ✅ No loop `for...of` (Funciona)
O loop `for...of` (introduzido no ES6) percorre valores de objetos iteráveis (como Arrays, Maps e Sets). A cada volta do loop, o JavaScript cria uma **nova constante independente** na memória, por isso o `const` funciona perfeitamente e protege a variável contra alterações acidentais dentro do bloco.

```javascript
// Com let (permite modificar 'score' dentro do loop)
{
    let scores =;
    for (let score of scores) {
        console.log(score); // 75, 80, 95
    }
}

// Com const (recomendado quando você não vai alterar o valor dentro do loop)
{
    let scores =;
    for (const score of scores) {
        console.log(score); // 75, 80, 95 (cria uma nova constante a cada iteração)
    }
}
```

### ❌ No loop `for` tradicional/imperativo (Gera erro)
No `for` clássico, a variável contadora (`i`) é reutilizada e precisa ser modificada a cada volta pelo incremento (`i++`). Como uma constante não pode ser reatribuída, ocorre um erro na segunda volta.

```javascript
// ❌ Erro com const: 'i++' tenta reatribuir a constante
{
    let scores =;
    for (const i = 0; i < scores.length; i++) {
        console.log(scores[i]); // Uncaught TypeError: Assignment to constant variable.
    }
}

// ✅ Solução: use 'let' para contadores de loop tradicional
{
    let scores =;
    for (let i = 0; i < scores.length; i++) {
        console.log(scores[i]); // 75, 80, 95
    }
}
```

---

## 📊 Resumo Rápido: Quando usar `const` vs `let`?

| Cenário | Usar `const`? | Motivo |
| :--- | :--- | :--- |
| **Valores fixos e configurações** | ✅ Sim | Garante que o valor não será sobrescrito. |
| **Objetos e Arrays** | ✅ Sim | Permite alterar propriedades/itens, mas protege a referência da variável. |
| **Loop `for...of`** | ✅ Sim | Uma nova constante é criada a cada iteração. |
| **Loop `for` tradicional (`i++`)** | ❌ Não (use `let`) | O contador precisa ser reatribuído a cada volta. |
| **Variáveis que mudam de valor** | ❌ Não (use `let`) | Ex: contadores, acumuladores ou estados que serão reatribuídos. |
