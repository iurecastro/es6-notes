//Example 1
let x = 10;
if(x==10){
    let x =20;
    console.log(x);
}
console.log(x);

//Example 2
var a = 10;
console.log(window.a); //10

//Example 3
let b = 20;
console.log(window.b); //undefined

//Example 4
for (var i=0; i < 5; i++){
    setTimeout(function (){
        console.log(i); //5 5 5 5 5
    }, 1000);
}

//Example 4 with let
for(let i=0; i < 5; i++){
    // when you use let, a new variable will be declared in each loop iteration.
    setTimeout(function(){
        console.log(i); // 0 1 2 3 4
    },1000);
}

//Example 4 with ES6 Style using narrow function.
for(let i=0; i < 5; i++){
    setTimeout(()=>console.log(i),1000);
}

//Exemple 5
for( var i=0; i < 5; i++){    
    (function (j){
        setTimeout(function(){
            console.log(j); //0 1 2 3 4
        },1000);
    })(i);
}


/*-------- Redeclaration --------*/
//Example 1
var counter = 0;
console.log(counter); // result = 0
var counter;
console.log(counter); // result = 0

//Example 2 using let

let counter = 0;
console.log(counter); // will print 0;
let counter; // if you redeclare de same variable and print on the next line will be an error: Identifier 'counter' has already been declared 
console.log(counter);


/* ------- JavaScript let variable and hoisting ---------------*/
//Example 1
{
    console.log(counter);
    let counter = 10; // You will receive error message because you need to declare de variable first an them use it: Uncaught ReferenceError: Cannot access 'counter' before initialization
}

/*------------ Temporal death zone (TDZ) --------------*/
//Example 1

{// enter new scope, tdz starts
    let log = function(){
        console.log(message);
    };
    let message = "Hello!";
    log(); // Result Hello!
}
//Example 2 
{//enter new scope
 console.log(typeof myVar); // undefined
 console.log(typeof message); // Error: Uncaught ReferenceError: Cannot access 'message' before initialization
 let message; 
 
}