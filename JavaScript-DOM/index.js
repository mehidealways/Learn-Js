//JavaScript DOM

//  Add Text inside tag
let headTitle = document.querySelector('h1');
// headTitle.innerText = 'Hello Mehide'
headTitle.innerText = headTitle.innerText + " Procoder"

//  Change text

// let boxes = document.querySelectorAll('.box');
// boxes[0].innerText = 'New 1';
// boxes[1].innerText = 'New 2';
// boxes[2].innerText = 'New 3';

// let newNum = 1
// for (box of boxes) {
//   box.innerText = `box No ${newNum}`;
//   newNum++;
// }

// Create Element

let learnBtn = document.createElement('button');
learnBtn.innerText = 'Learn More';
let heroArea = document.querySelector('.hero');
heroArea.append(learnBtn);  // Content - Last
// heroArea.prepend(learnBtn);  // fast
// heroArea.before(learnBtn);  // Before
// heroArea.after(learnBtn);  // After

//  Add Element
/*
function addFruits (nameFruits) {
  const li = document.createElement('li');
  li.innerHTML = `${nameFruits}`;
  document.querySelector('ul').appendChild(li)
}
addFruits('Orange');
addFruits('Graps');
*/
// Optimized Way

function addFruitsOp(nameFruits) {
  const li = document.createElement('li');
  li.appendChild(document.createTextNode(nameFruits));
  document.querySelector('ul').appendChild(li);
}

addFruitsOp('orange')
addFruitsOp('orange')

// Edite

const editeFruits = document.querySelector('li:first-child');
// console.log(editeFruits);
editeFruits.innerText = 'Bluebarry';

const newFruit = document.createElement('li');
newFruit.textContent = 'Strawberry';
editeFruits.replaceWith(newFruit);


