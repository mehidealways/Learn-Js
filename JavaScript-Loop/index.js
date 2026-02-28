// JavaScript Loop

let car = ['BMW', 'Volvo', 'Toyota', 'Ford', 'Tesla', 'Audi', 'TaTa'];
car.push('Hero');
// console.log(car[1]);

for (let i = 0; i < car.length; i++) {
  // console.log(car[i]);
}

// For In Loop

let person = {
  name: 'Milon',
  age: 25,
  country: 'Bangladesj',
  Job: 'Web Developer',
};

for (let i in person) {
  let capLatter = i.charAt(0).toUpperCase() + i.slice(1);
  // console.log(capLatter + ': ' + person[i]);
}

// For Each Method

car.forEach(function (i) {
  // console.log(i);
});

// For of Loop

for (let i of car) {
  // console.log(i);
}

// while Loop

let num = 0;
while (num < 10) {
  // console.log(num);
  num++;
}

// Loop Project

// Guess The Number

function guessTheNumber(defficulty) {
  let randomNumber;
  let attamps = 0;
  let maxAttamps;
  let range;

  // set defficulty

  switch (defficulty) {
    case 'easy':
      range = 10;
      maxAttamps = 5;
      randomNumber = Math.floor(Math.random() * 10) + 1; // Range 1 - 10
      // console.log(randomNumber);
      break;
    // set defficulty
    case 'medium':
      range = 100;
      maxAttamps = 7;
      randomNumber = Math.floor(Math.random() * 100) + 1; // Range 1-100
      // console.log(randomNumber);
      break;

    // set defficulty
    case 'hard':
      range = 1000;
      maxAttamps = 10;
      randomNumber = Math.floor(Math.random() * 100) + 1; // Range 1-1000
      // console.log(randomNumber);
      break;
    default:
      console.log("Invalid defficulty level. Choose 'easy','medium',or 'hard'");
  }

  // Get User input check Guess

  while (attamps < maxAttamps) {
    let guess = parseInt(
      prompt(
        `Guess a number between 1  and  ${range} (Inclusive).You Have ${
          maxAttamps - attamps
        } attamps left`
      )
    );
    attamps++;

    if (guess === randomNumber) {
      console.log('Congratulations! you Guess the number in',attamps, 'attamps');break
    } else if (guess < randomNumber) {
      console.log('Too Low.Please Try Again');
    } else {
      console.log('Too High.Please Try Again');
      
    }
  

    // console.log(guess);
  }
  if (maxAttamps === attamps) {
    console.log('Sorry,You ran out of attemps.The Number was',randomNumber);
  }
}

// Get user input deficuly

let defficulty = prompt(
  'Choose defficulty ( easy, medium, hard )'
).toLocaleLowerCase();

guessTheNumber(defficulty);
// console.log(defficulty);
