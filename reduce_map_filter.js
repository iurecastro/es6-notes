/******** .map example ***********/
const numbers = [5,10];

const doubleNumber = numbers.map((item) => item * 2);

console.log(doubleNumber); // [10, 20]

/******** End .map example ***********/

/****** .filter emample */

const grades=[8,9,6,10];
const approved = grades.filter(grades => grades >= 7);
console.log(approved); // [8, 9, 10]

/****** End .filter emample */


/******** .reduce example ***********/

const price = [10,20,50];
const total = price.reduce((aux, item) => aux + item, 0);
console.log(total);

/******** End .reduce example ***********/

/********** Using all together************/

const prices = [50,10,80,90];
const totalWithDiscount = prices
    .filter((price) => price >= 50)
    .map((price) => price * 0.9 )
    .reduce ((aux, price) => aux + price, 0)
console.log(totalWithDiscount);

/********** End Using all together************/