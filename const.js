/*-------- Declaring contants in  ES6 ----------*/

const CONTANT_NAME = value;

// by convention, the contant identifiers are in uppercase 

let a = 10;
a = 20;
a = a + 5;
console.log(a); //results in 25
/* -------------------- */
const RATE = 0.1;
RATE = 0.2; // TypeError: Assignment to constant variable. It's occur because constants are immutable and cannot be reassign to different values
/*------------------------*/

//const RED; // Uncaught SyntaxError: Missing initializer in const declaration
// this returns an error because you need to initialize the value to the variable declared.

/* ---------  JavaScript Const and Objects ---------- */

const person = { age:20}
person.age = 30; // Okay
console.log(person.age); // result 30

//if you reassing the value to the constant it's generate an error
// Exemple
//person = { age: 40 }; // Uncaught TypeError: Assignment to constant variable.

//If you want that the object to be immutable you need to use freeze]

//Example 1
"use strict" // activate strict mode to show the error, if not it onle will show th e age 20 and not display the error;
const person = Object.freeze({age:20});
person.age = 30; //It will generate an erro: Uncaught TypeError: Cannot assign to read only property 'age' of object '#<Object>
console.log("Person age is: ",person.age); // age still been 20

//Exampe 2 of object.freeze

const company = Object.freeze({
    name:"ABC Company",
    address:{
        street: "North 1st stree",
        city:"San Jose",
        state:"CA",
        postcode:"123456"
    }
});
company.address.country = "USA"; // Okay, it's works! the object address is not immutable and you can add new property to the object 

/* ---------  END JavaScript Const and Objects ---------- */

/* ----------  JavaScript Const and Arrays  -----------*/
const colors = ['red'];
console.log(colors);
colors.push('green'); // insert the value on the next position of the array
console.log(colors);
colors.push('blue'); // insert the value on the next position of the array
console.log(colors);
colors.pop(); // removes the last position of the array
console.log(colors);
colors.pop();// removes the last position of the array
console.log(colors);
colors = []; // Uncaught TypeError: Assignment to constant variable because we cannot reassign the array collor to another array.

/* ----------  END JavaScript Const and Arrays  -----------*/

/* ------------ JavaScript const in a for loop -------------*/
{ // Only to create a block or scope
    let scores = [75, 80, 95];
    // ES6 provides a new contruct called for ... of that allows you to create a loop interating over iterable objects such as arrays, maps, and sets.
    for(let score of scores){
        console.log(score);
        /*
        results:
                75
                80
                95    
        */
    }
}
// if you don't want to modify the score variable inside the loop, you can use the cont keyword insted:

{ // Used for create a scope
    let scores = [75, 80, 95];
    for (const score of scores){
        console.log(score);
        // in this case, a new score constant is created in each iteration
        /*
        results:
                75
                80
                95    
        */
    }
}
//Note: if you use imperative for loop whith const you will get an error ex.:
{
    let scores = [75, 80, 95];
    for(const i = 0; i< scores.length;i++){ // Uncaught TypeError: Assignment to constant variable.
        console.log(scores[i]); 
    }
}

//Note: if you use imperative for loop whith const you will get an error ex.:
{
    let scores = [75, 80, 95];
    for(let i = 0; i< scores.length;i++){ // Using let for this case is okay, it's works
        console.log(scores[i]); 
    }
}

/* ------------ END JavaScript const in a for loop -------------*/