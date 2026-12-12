var counter; // this is a global variable scope and can be accessible for any function

// Example 1
function increase(){
    var counter = 10;
}
console.log(counter);// counter is not defined, cannot access the counter variable here
// End Example 1

// Example 2

for(var i = 0; i < 5; i++){
    console.log("Inside the loop: ", i); 
    /* 
        Inside the loop:  0
        Inside the loop:  1
        Inside the loop:  2
        Inside the loop:  3
        Inside the loop:  4
    */
}
console.log("Outside the loop: ", i);// i still been 5 because of the loop increment i++ and cam be accessible outsite de for loop
// Outside the loop:  5

// Exemple 2

for(let i = 0 ; i < 5 ; i++){
    console.log("Inside the loop: ", i);
    /*
        Inside the loop:  0
        Inside the loop:  1
        Inside the loop:  2
        Inside the loop:  3
        Inside the loop:  4
    also means inside of scope
    */
}
console.log("Outside the loop: ", i); // Uncaught ReferenceError: i is not defined
//On this case i generate the error because when you use let declaration its a local scope and can be accessible only insite the block, on that case the block for
// also means outside of scope
//in javascript, a block is delimited by a pair of curly braces {}

/*scope*/
if(condition){
    //inside a block or scope
}
//outside a block or scope
for(...){
    //inside a block or scope 
}
//outside a block or scope
/*scope*/

/*--------------Global properties-------------*/
//var variable are added to the global object as properties
var counter = 0;
console.log(window.counter); // result 0;

//if you use let declaration its generate an error
let counter = 0;
console.log(windows.counter); // results Uncaught ReferenceError: windows is not defined.It's because let are not added to the global object.

/*-------------- END Global properties-------------*/

/* --------------   Redeclaration  ---------------*/
//Exemple 1 
var counter = 10;
var counter;
console.log(counter);// restults in 10

//Exemple 1  with let
let counter = 10;
let counter;
console.log(counter); //Error: Identifier 'counter' has already been declared

/* --------------   End Redeclaration  ---------------*/
