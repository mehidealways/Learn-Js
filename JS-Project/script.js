const body = document.getElementById('body');
const button = document.querySelectorAll('li');

/*
const redColor = document.querySelector('.red');
redColor.addEventListener('click', function () {
  body.style.backgroundColor = '#e74c3c';
});
const greenColor = document.querySelector('.green');
greenColor.addEventListener('click', function () {
  body.style.backgroundColor = '#2ecc71';
});
*/

// Optimized Option

// button.forEach(function (valu) {
//   valu.addEventListener('click', function () {
//     let classNum = this.classList.value;
//     body.style.backgroundColor = classNum;
//   })
// });

button.forEach(function (valu) {
  valu.addEventListener('click', function () {
    let classNum = this.classList[0];
    let color = '';
    if (classNum=== 'red') {
      color = '#e74c3c';
    }
    if (classNum=== 'green') {
      color = '#2ecc71';
    }
    if (classNum=== 'blue') {
      color = '#3498db';
    }
    if (classNum=== 'pink') {
      color = '#ff7979';
    }
    if (classNum=== 'purple') {
      color = '#9c88ff';
    }
    body.style.backgroundColor = color;
  });
});
