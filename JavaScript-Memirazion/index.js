// JavaScript Memoization

function squre(num) {
  return num * num;
}

// console.log(squre(4));

 
function memoSqr() {
  let cache = {};

  return function optimizedSrq(num) {
    if (num in cache) {
      console.log('Return form Chche');
      console.log(cache);
    } else {
      const result = squre(num);
      cache[num] = result;
      console.log('Computing Square');
      return result;
    }
  };
}

// Usage
const memoSuqare = memoSqr();
console.log(memoSuqare(4));
console.log(memoSuqare(4));

