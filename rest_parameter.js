
/************** Rest Parameters ********************/
// A rest parameter allows you to represent an indefinite number of arguments as an array.

function fn(a, b, ...args){ // The last parameter is prefixed with the tree dots and it's called a rest parameter.
    //...
}

/*
function fn(a, ...rest, b){Uncaught SyntaxError: Rest parameter must be last formal parameter
    //error
}
Rest parameter must appear at the end of the argument list.

*/

/********** Example 1 ***************/
{
    function sum(...args){
        let total = 0;
        for(const a of args){
            total += a;
        }
        return total;
    }
    let result = sum (1,2,3);
    console.log(result);
}




/********** End Example 1 ***************/

/********** Example 2 ***************/
{
    function sum(...args){
        return args
        .filter(function(e){
            return typeof e ==='number';
        })
        .reduce(function(prev, curr){
            return prev + curr
        });
    }
    let result = sum(10,'Hi',null,undefined,50);
    console.log(result);
}
/********** End Example 2 ***************/

/********** Example 3 ***************/
// Suppose you need to filter the arguments based on a specif type such as numbers, strings, boolean, and null

function filterBy(type, ...args){
    return args.filter(function(e){
        return typeof e===type;
    });
}

filterBy('number', 50, 'test', 45, 89,null, undefined); //[ 50, 45, 89]
/********** End Example 3 ***************/

/******* REST FUNCTION AND ARROW FUNCTION */
// An arrow function does not have the arguments object. If you want to pass some argumentos to the arrow funcion, you must use rest parameters.
    const combine = (...args) => { 
        return args.reduce(function(prev, curr){
            return prev + ' ' + curr;
        });
     };

     let message = combine('JavaScript', 'Rest', 'Parameters');
     console.log(message); //JavaScript Rest Parameters

/******* END REST FUNCTION AND ARROW FUNCTION */


/*************Rest parameter in a dynamic function **********/

var showNumbers = new Function('...numbers', 'console.log(numbers)');
showNumbers(1,2,3)

/************* End Rest parameter in a dynamic function **********/