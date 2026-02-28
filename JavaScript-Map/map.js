// JavaScript Map

const furist = ['Mango', 'Apple', 'Orange', 'Graps', 'Banana']

// console.log(furist);

const stack = [
  {
    name: 'WordPress',
    property: 'JavaScript,PHP,WordPress,MySQL',
    foundation: 'PHP',
    tranding: false,
    price: 3500,
  },
  {
    name: 'MERN',
    property: 'JavaScript,Mongo,Express.js, React.js,Node.js',
    foundation: 'PHP',
    tranding: false,
    price: 3500,
  },
];

// furist.forEach(furist=>console.log(furist))

const fruitCapB = furist.filter((furist)=> furist.toLocaleLowerCase().startsWith('b'))

const fruitsLenth5 = furist.filter(frut => frut.length === 5)

const furitStartG = furist.filter(frut => frut.toLocaleLowerCase().includes('g'))

// console.log(furitStartG);

const numbers = [1, 2, 3, 4, 5, 6, 7];
const big5 = numbers.filter(num => {
 return  num > 5
});


let userStack = stack.filter(sk => sk.foundation === 'PHP');

// console.log(userStack);


// JavaScript Map
// const myNum = numbers.map(num => num + 5);
const myNum = numbers
  .map(num => num + 5)
  .map(num => num * 5)
  .filter(num => num > 50);

// console.log(myNum);

// JavaScript Reduce

const totalNum = numbers.reduce((acc, cuerValue,) => {
  // console.log(`accumulator ${acc} and Current Value ${cuerValue} `);
  return acc + 
    cuerValue
}, 0);
  
// console.log(TransitionEventalNum);

const coursePrice = stack.reduce((acc, course) => acc + course.price, 100);
console.log(coursePrice);
