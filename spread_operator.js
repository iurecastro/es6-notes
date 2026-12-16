/************** Spread operator *******************/
//The spread operator allows you to spread out elements of an interable object such as an array, map, or set

//Example 1
{
    const odd = [1,3,5];
    const combined = [2,4,6, ...odd]; // three dots in front of the odd array is the spread operator
    console.log(combined); // [ 2, 4, 6, 1, 3, 5 ]
}
//Example 2

{
    function f(a,b, ...args){
        console.log(args);
    }
    f(1,2,3,4,5);//  [3, 4, 5]

    //f( 1,  2,  3, 4, 5 )
      // │   │   └──┬──┘
      // a   b    ...args  -> [3, 4, 5]

}
//Example 3
// The rest parameter must be the last arguments of a function. However, the spread opeator can be anywhere.
{
    const odd = [1,3,5];
    const combine = [...odd, 2,4,6];
    console.log(combine); //[1, 3, 5, 2, 4, 6]

}
// or
{
const odd = [1,3,5];
const combine = [2, ...odd, 4, 6];
console.log(combine);
}

/*************** Spread operator and apply() Method ******************/
    //Exmaple 1
    {
        function compare(a, b){
            return a - b;
        }
        console.log(compare(6,4)); // 2
    }

    // In ES5, to pass an array of two numbers to the compare() function, you often use the apply()
    //Example 2
    {
        let result = compare.apply(null, [6,4]);
        console.log(result); // 2
    }

    {
        // However, by using the spread operator, you can pass an array of two numbers to the compare() function.
        let result = compare(...[6,2]);
        console.log(result); //2
    }

/*************** End Spread operator and apply() Method ******************/

/******************** A better way to use the Array's push() Method***********************/
    {
        let rivers = ['Nile', 'Gangers', 'Yangte'];
        let moreRivers = ['Danube', 'Amazon'];
        [].push.apply(rivers, moreRivers);
        console.log(rivers); //['Nile', 'Gangers', 'Yangte', 'Danube', 'Amazon']

    }
    //or
    {
        let rivers = ['Nile', 'Gangers', 'Yangte'];
        let moreRivers = ['Danube', 'Amazon'];
        rivers.push(...moreRivers);
        console.log(rivers); //['Nile', 'Gangers', 'Yangte', 'Danube', 'Amazon']

    }

/******************** End A better way to use the Array's push() Method***********************/


/******************* Spread operator and array manipulation ************************/
    // 1 - Constructing array literal

    {
        let initialChars = ['A','B'];
        let chars = [...initialChars, 'C', 'D' ];
        console.log(chars); //  ['A', 'B', 'C', 'D']

    }

    // 2 - Concatenating arrays
    {
        let numbers = [1, 2];
        let moreNumbers = [3,4];
        let allNumbers = [...numbers, ...moreNumbers];
        console.log(allNumbers); // ['A', 'B', 'C', 'D']

    }
    // 3 - copying an array
    {
        let scores = [80,70,90];
        let copiedScores = [...scores];
        console.log(copiedScores); // [80, 70, 90]

    }


/******************* End Spread operator and array manipulation ************************/

/********** Spread operator and strings *********/
    {
        let chars = ['A', ...'BC', 'D'];
        console.log(chars); //  ['A', 'B', 'C', 'D']

    }

/********** End Spread operator and strings *********/