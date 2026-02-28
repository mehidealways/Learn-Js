// JavaScript This

// console.log(this);
var firstName = 'Milon';

function myFunction() {
  return this;
}
// console.log(myFunction());

const myFunc = () => {
  // console.log(this);
};
myFunc();

const mybtn = document.querySelector('button');
mybtn.addEventListener('click', function () {
  console.log(this);
})

// let fName = 'Mehide';
var fName = 'Milon';
const student = {
  fName: 'Milon',
  sInfo: function () {
    return `${this.fName} love to read`;
  },
  arrowFunco: () => {
     return `${this.fName} love to read`;
  }
}
console.log(student.sInfo());
console.log(student.arrowFunco());
