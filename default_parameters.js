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






/************ End Evaluating default parameters************/