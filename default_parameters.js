/**** Example 1  */
function say(message="Hi"){
    console.log(message);
}
say(); // 'Hi'
say('Hello'); // 'Hello'

/* Example 2 */
// Aruments vs Parameters

// In this exemple x and y are the paramters of the add() function 
// and de values passed to the add() funcion 100 and 200 are the arguments
// By definition, parameter are what you specify in the function declaration and arguments are what you pass into the function
function add(x, y){
    return x + y;
}
add(100,200); // 300

// Setting JavaScript default parameter for a function

function say(message){
    console.log(message);
}
say();// As you don't pass any argument into the say() funcion the result will be undefined
say("Hello!");// Hello! 

//Example 3
function say(message="Hi"){
    console.log(message);
}
say();//Hi default parameter
say(undefined);// Hi also took default parameter
say("Hello!");// the function took the string Hello! as the default parameter

/************ Passing undefined arguments **************/

function createDiv(height='100px', width='100px', border='solid 1px red'){
    let div = document.createElement('div');
    div.style.height=height;
    div.style.width=width;
    div.style.border=border;
    document.body.appendChild(div);
    return div;
}
createDiv();// The Example doen't pass any argument, so createDiv() function use a default values; 
createDiv(undefined,undefined,'5px dashed blue'); // The example changes the default values and chages the border; 
/************ End Passing undefined arguments **************/

/************ Evaluating default parameters************/

//Example 1
function put(toy, toyBox=[]){
    toyBox.push(toy);
    return toyBox;
}
console.log(put('Toy car')); //-> ['Toy Car']
console.log(put('Teddy Bear'));// -> ['Teddy Bear'], not ['Toy Car','Teddy Bear'] because the javascript evaluates the default arguments at the time you call the function.

//Example 2
function date(d=today()){
    console.log(d);
}
function today(){
    return (new Date()).toLocaleDateString("en-GB");
}
date(); // 13/12/2026
//The date() function takes one parameter whose default value is the returned value of the today() function.

//Example 3
//Making arguments mandatory

function requiredArg(){
    throw new Error("The argument is required.");
}
function add(x=requiredArg(), y= requiredArg()){
    return x + y;
}
add(10);//Error: The argument is required.
add(20,20);//40

/************ End Evaluating default parameters************/

/*************Using other parameters in default values **********************/
//Example 1
function add(x=1, y = x, z = x + y){
    return x + y +z;
}
console.log(add()); //4

//Example 2

// if you reference the parameter that has not been initialized yet, you will get an erro. For example:
'strict'
function subtract(x = y, y = 1){
    return x-y;
}
subtract(); //Uncaught ReferenceError: Cannot access 'y' before initialization because y doesn't have any value. left to rigth
subtract(10);// 9 because x receives 10;

/*************End Using other parameters in default values **********************/

/************* Using Functions ********************/
// Using a return value of a funcition as a default value for a parameter
let taxRate = () => 0.1;
let getPrice = function (price, tax = price * taxRate()){
    return price + tax;
}
let fullPrice = getPrice(100);
console.log(fullPrice);  // 110

//In the getPrice() function, we called the taxtRate() funciont to get the tax rate and use this tax rate to calculate the tax amount from the price.

/************* End Using Functions ********************/

/******** The argument object**********/
function add(x , y = 1, z = 2){
    console.log( arguments.length);
    return x + y + z;
}
add(10); // 13 because it's add default value
add(10, 20); // 32  because it's add default value
add(10, 20 , 30); //60 
/******** End The argument object**********/
