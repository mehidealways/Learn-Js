//JAVASCRIPT DATE

const myDate =new Date();

// console.log(myDate);
//  console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleString('defult',{
//     weekday: 'short'
// }));


let updateDate = new Date(
    2025, 3 ,5
)

// console.log(updateDate);

let myTime = Date.now();
/*
function simpleTask (){
    for (let step =0; step < 100; step++){
        console.log('Walking east to one step');
    }
}
let startTime = Date.now();
let endTime = Date.now();
console.log(`The task took ${endTime - startTime} millisecond to complete`);

simpleTask ();
*/
console.log(Math.floor(myTime/1000));

console.log(myDate.getFullYear());




