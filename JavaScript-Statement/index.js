//JavaScript Conditional Statement

/*
!CONDITIONAL STATEMENT
 * IF 
 * ELSE
 * ELSE IF
 * SWITCH
*/
 
/**
 if (Condition){

 code;

 }
 */

let age = 40;
if (age > 40){
    console.log('You are Old');
}else if (age > 18){
    console.log('You are ready to open google account');
}

else{
    console.log('You Are Not Ready');
}



let category = 'Motor ';
let carType;

switch (category){
    case 'car':
        carType = 'This is a car';
        break
    case 'Motor Bike':
        carType = ' This a Motor Bike';
        break
    default:
        carType = 'Unknown Vehicle Category'
}

console.log(carType);