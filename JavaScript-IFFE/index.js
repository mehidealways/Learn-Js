// JavaScript IFFE
const aFunction = function (a, b) {
  console.log(`A Simple FUnction ${a + b}`);
};
aFunction(3, 5);
aFunction(7, 5);
(
  function (a, b) {
    console.log(a + b);
  }
)(4, 4);

  ((a, b) => console.log(a * b)
  )(3, 5);

// Why you IFFE - Global Polution

/*
const h3 = document.querySelector('.h3');
h3.style.backgroundColor = 'red';
const h4 = document.querySelector('.h4');
h4.style.backgroundColor = 'yellow';
*/

// Good Practies For IFFE- Not a Global Polution
(
  function () {
    const h3 = document.querySelector('.h3');
    h3.style.backgroundColor = 'red';
    const h4 = document.querySelector('.h4');
    h4.style.backgroundColor = 'yellow';
  }
)();

// Store IFFE In Variable

const myModul = (
  function () {
    let privateVar = "This a Private Variable"
    function privateFun() {
      console.log('This a Private Function');
    }

    return {
      publicVar: 'This is a Public Variable',
      publicMethod: function () {
        privateFun()//also Access
      return'This a public Method';
      },
      
    };

  })();

// console.log(myModul.privateVar); // Unaccessible
// console.log(myModul.privateFun());// Unaccessible
console.log(myModul.publicVar); // Accessible
console.log(myModul.publicMethod());