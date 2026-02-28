const numbers = [12, 23, 45, 34,77 , 45];

// for (let i = 0; i < numbers.length; i++){
//   const number = numbers[i];
//   console.log(number);
// }
// for (const number of numbers) {
//   console.log(number);
// }

const products = [
  {id:1,name:'walton laptop', price:17000},
  {id:2,name:'Apple', price:17000},
  {id:3,name:'samsung s10', price:17000},
  {id:4,name:'xiami phone one night', price:17000},
  {id:5,name:'mack book air', price:17000},
  {id:6,name:'lenovo yoga 2025 laptop', price:17000},
  {id:7,name:'one plus f11', price:17000},
  {id:8,name:'nokia', price:17000},
]

// for (const product of products){
//   console.log(product);
// }

function matchedProducts(product, search) {
  const matched = [];
  for (const product of products) {
    if (product.name.includes(search.toLowerCase())) {
     matched.push(product)
   }
  }
  return matched;
}

const result = matchedProducts(products, 'laptop')
console.log(result);