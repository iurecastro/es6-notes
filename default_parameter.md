# 📚 Guia de Estudo: Parâmetros Padrão (*Default Parameters*) em JavaScript (ES6)

Este resumo explica como definir valores padrão para parâmetros de funções no ES6, a diferença entre parâmetros e argumentos, avaliação em tempo de execução, uso de funções como valores padrão e o comportamento do objeto `arguments`.

---

## 1. Parâmetros vs. Argumentos

* **Parâmetros (*Parameters*):** São os nomes das variáveis listadas na declaração da função.
* **Argumentos (*Arguments*):** São os valores reais passados para a função no momento em que ela é chamada.

```javascript
// 'x' e 'y' são PARÂMETROS
function add(x, y) {
    return x + y;
}

// '100' e '200' são ARGUMENTOS
add(100, 200); // Saída: 300
```

---

## 2. Definindo Valores Padrão (*Default Parameters*)

Antes do ES6, se você não passasse um argumento, o parâmetro recebia automaticamente `undefined`. Com o ES6, é possível atribuir um valor padrão diretamente na assinatura da função.

```javascript
// Sem valor padrão
function sayWithoutDefault(message) {
    console.log(message);
}
sayWithoutDefault();          // Saída: undefined
sayWithoutDefault("Hello!");  // Saída: "Hello!"

// Com valor padrão (ES6)
function say(message = "Hi") {
    console.log(message);
}
say();          // Saída: "Hi" (usa o valor padrão)
say(undefined); // Saída: "Hi" (passar undefined também ativa o valor padrão)
say("Hello!");  // Saída: "Hello!" (sobrescreve o padrão)
```

---

## 3. Passando `undefined` para Pular Parâmetros

Quando uma função possui vários parâmetros com valores padrão e você deseja alterar apenas um dos últimos, basta passar `undefined` nas posições anteriores para que elas assumam seus valores padrão.

```javascript
function createDiv(height = '100px', width = '100px', border = 'solid 1px red') {
    let div = document.createElement('div');
    div.style.height = height;
    div.style.width = width;
    div.style.border = border;
    document.body.appendChild(div);
    return div;
}

// Usa todos os valores padrão
createDiv();

// Mantém height e width padrão, alterando apenas o border
createDiv(undefined, undefined, '5px dashed blue');
```

---

## 4. Avaliação em Tempo de Chamada (*Evaluation at Call Time*)

O JavaScript avalia os valores padrão **no momento exato em que a função é chamada**, e não quando ela é declarada. Isso significa que um novo objeto ou array é criado a cada nova chamada.

```javascript
function put(toy, toyBox = []) {
    toyBox.push(toy);
    return toyBox;
}

console.log(put('Toy car'));    // Saída: ['Toy car']
console.log(put('Teddy Bear')); // Saída: ['Teddy Bear'] (um novo array [] foi criado nesta chamada)
```

---

## 5. Usando Funções como Valores Padrão

Você pode chamar outras funções para gerar valores dinâmicos ou até mesmo para tornar argumentos obrigatórios.

### Exemplo A: Valor dinâmico (data atual)
```javascript
function today() {
    return (new Date()).toLocaleDateString("en-GB");
}

function date(d = today()) {
    console.log(d);
}

date(); // Saída: data atual formatada (ex: 13/12/2026)
```

### Exemplo B: Tornando argumentos obrigatórios
Se o argumento não for fornecido, a função padrão é executada e lança um erro.

```javascript
function requiredArg() {
    throw new Error("The argument is required.");
}

function addRequired(x = requiredArg(), y = requiredArg()) {
    return x + y;
}

addRequired(10);     // ❌ Error: The argument is required. (faltou o argumento 'y')
addRequired(20, 20); // ✅ Saída: 40
```

### Exemplo C: Calculando imposto com base em outro parâmetro
```javascript
let taxRate = () => 0.1;

// A função taxRate() retorna 0.1 e calcula o valor do imposto (tax) a partir de price
let getPrice = function (price, tax = price * taxRate()) {
    return price + tax;
};

let fullPrice = getPrice(100);
console.log(fullPrice); // Saída: 110 (100 + 10)
```

---

## 6. Referenciando Outros Parâmetros e a TDZ

Os parâmetros são avaliados **da esquerda para a direita**. Um parâmetro pode usar o valor de outro parâmetro declarado à sua esquerda, mas nunca de um parâmetro à sua direita (que ainda não foi inicializado e está na *Temporal Dead Zone*).

```javascript
// ✅ Funciona: 'y' usa 'x', e 'z' usa 'x' e 'y' (todos já inicializados à esquerda)
function add(x = 1, y = x, z = x + y) {
    return x + y + z;
}
console.log(add()); // Saída: 4 (1 + 1 + 2)

// ⚠️ Atenção à ordem (esquerda para direita) e à TDZ:
function subtract(x = y, y = 1) {
    return x - y;
}

subtract();   // ❌ ReferenceError: Cannot access 'y' before initialization
subtract(10); // ✅ Saída: 9 (como 'x' recebeu 10, a expressão 'x = y' foi ignorada)
```

---

## 7. O Objeto `arguments` com Parâmetros Padrão

O objeto `arguments` registra **apenas os argumentos que foram realmente passados na chamada da função**, ignorando os valores preenchidos pelos parâmetros padrão.

```javascript
function sum(x, y = 1, z = 2) {
    console.log("Qtd. argumentos passados:", arguments.length);
    return x + y + z;
}

sum(10);         // arguments.length: 1 | Retorno: 13 (10 + 1 + 2)
sum(10, 20);     // arguments.length: 2 | Retorno: 32 (10 + 20 + 2)
sum(10, 20, 30); // arguments.length: 3 | Retorno: 60 (10 + 20 + 30)
```
