
//! task 1
function oddNumber(num) {
  
  if (num % 2 === 1) {
    console.log('this is odd number',num);
  }
  else {
  console.log('this is even number');  
  }
 
}

// oddNumber( 1)

//! task 2

function passOrFail(num) {
  if (num >= 40) {
    console.log('Pass',num);
  }
  else {
    console.log('Fail', num);
  }
}
// passOrFail(55)

//! Task 3
 
function doIt(num) {
  if (num >= 18) {
    console.log('you Can handdle Case',num);
  }
  else {
    console.log('Do not handdle this Case Beacuse You are',num);
  }
}
// doIt(43)

//! Task 4

function range(num) {
  if ( num >= 10){
     console.log('This is Higer Number',num);
   }
  else if (num > 0) {
    console.log('This low number',num);
  }
  else if (num < 0) {
    console.log('Fucking number',num);
  }
 
}

//  range(1);

//! Task 5
/**
 * 80 or more

60 to 79

40 to 59

Below 40
 */

function fingHigherNumber(num) {
  if (num >= 80) {
    console.log('This is Higer Number',num);
  }
  else if (num >= 60) {
    console.log('This is Medium Number',num);
  }
  else if (num >= 40) {
    console.log('This is Lowe Number',num);
  }
  else {
    console.log('This is Too Lower Number',num);
  }
}

// fingHigherNumber(1000)

//! Task 6

/**
 * 
 * 1️⃣ আগে চেক করো → number কি না
2️⃣ তারপর চেক করো → 0 এর নিচে কি না
3️⃣ তারপর চেক করো → 18 বা বেশি কি না
4️⃣ না হলে → under 18} num 
 */

function orderCondition(num) {
   
  if (typeof num !== "number") {
   console.log('Is not a number');
  }
  else if (num <0 ) {
    console.log('Your are Fucking Adult :',num);
  }
  else if (num >= 18) {
    console.log("Your Are Adult Because of Your Age is :",num);
  }
  
  else {
    console.log("Your are Under 18",num);
  }
 
}

// orderCondition(1)

// ! Task 7

function validPass(num , pass) {
  
  if ( num === "admin" &&  pass === "1234") {
    console.log('You are Success Fully login');
  }
  else {
    console.log('Wrong user name and Uer Password');
  }
}

validPass("admin" ,"1234")
