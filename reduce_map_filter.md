# 📚 Guia de Estudo: Métodos de Array (`.map()`, `.filter()` e `.reduce()`)

Assim como o `.reduce()`, o `.map()` e o `.filter()` funcionam como loops `for` embutidos que percorre arrays de forma declarativa. A principal vantagem é a **imutabilidade**: eles devolvem um novo array (ou valor) sem modificar a lista original.

---

## 📊 Resumo Comparativo

A grande diferença entre os três está no propósito e no resultado final que cada loop entrega:

| Método | Papel | O que faz | Tamanho do resultado |
| :--- | :--- | :--- | :--- |
| **`.map()`** | **O Transformador** | Transforma cada item da lista aplicando uma regra. | Sempre tem o **mesmo tamanho** da lista original. |
| **`.filter()`** | **A Peneira** | Filtra apenas os itens que passam em um teste lógico (`true`). | Geralmente é **menor** (ou igual) à lista original. |
| **`.reduce()`** | **O Acumulador** | Reduz a lista inteira a um único resultado (número, string, objeto, etc.). | Vira um **único valor final**. |

---

## 1. `.map()` — O Transformador

Ele passa por cada item da lista, aplica uma regra de transformação e guarda o resultado em uma nova lista do mesmo tamanho.

### Exemplo Prático (Dobrando valores)
```javascript
const numbers =;

const doubleNumber = numbers.map((item) => item * 2);

console.log(doubleNumber); // Saída: [10, 20]
console.log(numbers);      // Saída: [5, 10] (array original intacto)
```

### Comparação: Jeito tradicional (`for`) vs. `.map()`
```javascript
const numeros =;

// ❌ Jeito tradicional (imperativo com for e array auxiliar)
const aux = [];
for (let i = 0; i < numeros.length; i++) {
    aux.push(numeros[i] * 2);
}
console.log(aux); // Saída: [2, 4, 6]

// ✅ Jeito moderno com .map() (declarativo)
const dobrados = numeros.map((item) => item * 2);
console.log(dobrados); // Saída: [2, 4, 6]
```

---

## 2. `.filter()` — A Peneira

Ele passa por cada item e faz uma pergunta que só pode ser respondida com **Verdadeiro (`true`)** ou **Falso (`false`)**. Se for verdadeiro, o item entra na nova lista; se for falso, é descartado.

### Exemplo Prático (Notas aprovadas)
```javascript
const grades =;

// Mantém apenas as notas maiores ou iguais a 7
const approved = grades.filter((grade) => grade >= 7);

console.log(approved); // Saída: [8, 9, 10]
```

### Comparação: Jeito tradicional (`for`) vs. `.filter()`
```javascript
const notas =;

// ❌ Jeito tradicional (com for e if)
const aux = [];
for (let i = 0; i < notas.length; i++) {
    if (notas[i] > 10) {
        aux.push(notas[i]);
    }
}
console.log(aux); // Saída: [12, 20]

// ✅ Jeito moderno com .filter()
const aprovadas = notas.filter((nota) => nota > 10);
console.log(aprovadas); // Saída: [12, 20]
```

---

## 3. `.reduce()` — O Acumulador

Ele percorre todos os itens da lista acumulando o resultado em uma variável auxiliar (`aux` ou `acc`) até transformar todo o array em um único valor final. O `0` no final define o valor inicial do acumulador.

### Exemplo Prático (Somando preços)
```javascript
const pricesList =;

// 'aux' é o acumulador (começa em 0) e 'item' é o valor atual do loop
const total = pricesList.reduce((aux, item) => aux + item, 0);

console.log(total); // Saída: 80
```

---

## 4. O Poder de Juntar os Três (*Method Chaining*)

No dia a dia, como `.filter()` e `.map()` retornam novos arrays, você pode encadear esses métodos um atrás do outro como uma linha de montagem:

```javascript
const prices =;

const totalWithDiscount = prices
    .filter((price) => price >= 50)            // 1. Filtra os itens >= 50: [50, 80, 90]
    .map((price) => price * 0.9)               // 2. Aplica 10% de desconto: [45, 72, 81]
    .reduce((aux, price) => aux + price, 0);   // 3. Soma todos os valores: 198

console.log(totalWithDiscount); // Saída: 198
```
