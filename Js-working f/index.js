// JavaScript Variable


/*
 * Example of Variable
 */

let fruits = 'Banana';

console.log(`${fruits} is my favorite,${fruits} I Like to eat Fruits`);


/* Var Variable 
 * You can re declare
 * You can re Assaing
 * Global Scooped
 * Var Is Hosted
 */

var a = 10; //Example of Var Variable
var a = 20;
    // a = 'Bangladesh'
{
    var blocked = 30;
    // console.log(a);
    // console.log(blocked);
}

// console.log(a);



/* let Variable 
 ! You can not re declare
 * You can re Assaing
 ? Block Scooped
 ! let is not Hosted
 */

let b = 20; 
b = 10;
// console.log(b);

/* Const Variable 
 ! You can not re declare
 ! You can not re Assaing
 ? Block Scooped
 ! let is not Hosted
 */

 const c = 30;
 const d =40;
//  console.log(d);
// console.log(c);

// Just for Arry and Object
const person = {
    firstName: 'Milon',
    age: 25,
};
person.country = 'Bangladesh'
person.age = 30;
// console.log(person);


//-------End Variable------//

//JavaScript Operator


/*
 * Arithmemtic Operator
 */

let x = 50;
let y = 20;
let e = x % y;

// console.log(e);

// let userInput = prompt ("Enter a Number:")
// let number = parseInt(userInput)
// if (number % 2 === 0) {
// console.log(`${number} is even number`);
// }
// else{
    
//     console.log(`${number} is odd number`);
// }

/*
 * Incriment Operator
 */
let g = 10;
g = g + 1;
    g++ //Increment

console.log(g);


/*
 * Comparison Operator
 */

let p = 5;   //Example
let q = 10;

console.log(p == q); // equal to
console.log(p === q);// equal value and equal type
console.log(p !== q);// not equal value or not equal type

console.log(p > q); // Greater Than
console.log(p < q); // Less Than
console.log(p <= q);// Less Than equal to 
console.log(p >= q);// Greater Than equal to


/*
 * Logical Operator
 */

// && AND Operator
// || OR Operator
// !(p<q) NOT Operator


/*
 * Assignment Operator
 */

let j = 10;
let k = 20;
    j = j+k;
    j+= k;

    j = j-k;
    j-= k;

    j = j*k;
    j*= k;

    j = j/k;
    j/= k;

    console.log(j);


    /*
     * Conditional ( Ternary ) Operator
    */
let t = a < b ? 'True' : 'false';
console.table(t);