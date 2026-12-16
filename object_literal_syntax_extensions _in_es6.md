# 📚 Guia de Estudo: Extensões de Objetos Literais (*Object Literal Extensions*) no ES6

O ES6 introduziu sintaxes mais limpas e expressivas para criar objetos literais, reduzindo a repetição de código ao definir propriedades, chaves dinâmicas e métodos.

---

## 1. *Object Property Initializer Shorthand* (Propriedades Abreviadas)

Quando o nome da propriedade de um objeto é idêntico ao nome da variável que guarda seu valor, você não precisa repetir `chave: chave`. Basta escrever o nome da variável uma única vez.

### Exemplo em Retorno de Função
```javascript
// ❌ Jeito antigo (ES5 - repetitivo)
function createMachineES5(name, status) {
    return {
        name: name,
        status: status
    };
}
console.log(createMachineES5('Computer', 'On')); // Saída: { name: 'Computer', status: 'On' }

// ✅ Jeito moderno (ES6 - abreviado)
function createMachine(name, status) {
    return { name, status };
}
console.log(createMachine('Computer', 'On')); // Saída: { name: 'Computer', status: 'On' }
```

### Exemplo com Variáveis Locais
```javascript
let name = 'Computer',
    status = 'On';

let machine = {
    name,
    status
};

console.log(machine); // Saída: { name: 'Computer', status: 'On' }
```

---

## 2. *Computed Property Names* (Nomes de Propriedades Computadas)

No ES6, você pode usar colchetes `[ ... ]` diretamente na criação do objeto literal para definir o nome de uma propriedade a partir do valor de uma variável ou de uma expressão (como uma concatenação de strings).

### Exemplo 1: Usando uma variável como chave
```javascript
let name = 'machine name';

let machine = {
    [name]: 'server',
    'machine hours': 1000
};

console.log(machine[name]);           // Saída: 'server'
console.log(machine['machine hours']); // Saída: 1000
```

### Exemplo 2: Usando uma expressão como chave
```javascript
let prefix = 'machine';

let machine = {
    [prefix + ' name']: 'server',
    [prefix + ' hours']: 1000
};

console.log(machine['machine name']);  // Saída: 'server'
console.log(machine['machine hours']); // Saída: 1000
```

---

## 3. *Concise Method Syntax* (Sintaxe Concisa de Métodos)

Antes do ES6, para criar um método dentro de um objeto, era obrigatório usar dois pontos e a palavra-chave `function`. Com a sintaxe concisa do ES6, você pode omitir o `: function`.

### Comparação: ES5 vs. ES6
```javascript
// ❌ Jeito antigo (ES5)
let serverES5 = {
    name: 'Server',
    restart: function () {
        console.log("The " + this.name + " is restarting...");
    }
};
serverES5.restart(); // Saída: The Server is restarting...

// ✅ Jeito moderno (ES6 - Concise Method Syntax)
let server = {
    name: 'Server',
    restart() {
        console.log("The " + this.name + " is restarting...");
    }
};
server.restart(); // Saída: The Server is restarting...
```

### Métodos com Espaços no Nome
A sintaxe concisa também permite criar métodos cujos nomes contêm espaços (colocando-os entre aspas). Para executá-los, basta usar a notação de colchetes `objeto["nome do metodo"]()`.

```javascript
let server = {
    name: "Server",
    restart() {
        console.log("The " + this.name + " is restarting...");
    },
    "starting up"() {
        console.log("The " + this.name + " is starting up...");
    }
};

server["starting up"](); // Saída: The Server is starting up...
```

---

## 📊 Resumo Rápido

| Recurso ES6 | Antes (ES5) | Agora (ES6) |
| :--- | :--- | :--- |
| **Propriedade abreviada** | `{ name: name }` | `{ name }` |
| **Propriedade computada** | `obj[prefix + 'Name'] = 'x'` (fora do objeto) | `{ [prefix + 'Name']: 'x' }` (dentro do objeto) |
| **Método conciso** | `{ restart: function() {} }` | `{ restart() {} }` |
