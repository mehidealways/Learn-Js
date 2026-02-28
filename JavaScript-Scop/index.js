// JavaScript Scope
/* 
 * Global Scope
 * Local Scope
 */

let car = 'Audi';

console.log(car);

if (true) { // Block Scope
  console.log(car);
  let bike = 'R15';
  console.log(bike);
}
// console.log(bike);


function firstName() { // function Scope
  let cycle = 'Duronto';
  console.log(cycle);
  console.log(car);
  function lastName() {
    let furits = 'Mango';
    console.log(furits);
  }
  lastName();
}
firstName();


