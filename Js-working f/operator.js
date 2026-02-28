
// JavaScript  Funtaion

function myFunction(fullName, age , dateOfBirh = 1991) {
    console.log('Hello ' +  fullName + ' i am ' + age + ' My Date Of Birth ' + dateOfBirh);
}
myFunction('Milon', 25, 1995);
myFunction( 'Hasan',35);




function isSubscribe () {
    console.log('Subcribed');
}

document.getElementById ('btn').addEventListener('click', isSubscribe);

//Self - Incokeing Function

(function(message){
    console.log('I am self-Invokein Function',message);
}('Hello Milon'));

let maths = function (x, y){
    return x * y;
    console.log('Testing I am not Working');
};
console.log(maths(3,4));
console.log(maths(4,4));


function newFunc (){
    let firstName = 'Milon';
    console.log(firstName);
};
newFunc();
//--------
function newFuncs (){
    let firstName = 'Milon';
    console.log(firstName);
};
newFuncs();


let numbers = [4,5,6,7];
let sqNumber = numbers.map(function(number){
   return number * number;
});

console.log(sqNumber);

// Arrow Function

/*

let add = function (x,y) {
    return x + y;
};
console.log(add(5,6));

*/
let add =  (x,y) => x + y;

console.log(add(5,6));


function greet (firstName){
    function sayHello () {
        alert ('Hello ' + firstName)
    } 
    sayHello();
};
greet ('milon')