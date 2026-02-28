
// JavaScript Arrays

// const language2 = new Array( 'HTML','CSS','JAVASCRIPT','PHP',true, 50 );


const language = [ 'HTML','CSS','JAVASCRIPT','PHP',true, 50 ];

language[4] = 'Tailwind Css'
language[5] = 'React.js'
language[6] = 'Vue.js'
language[7] = 'Laravel'

console.log(language);
// console.log(language.join(' " '));

//First Item
console.log(language[0]);
//Last Item
console.log(language[language.length-1]);
//Delet or Remove Last Item
language.pop();
//Add last Item
language.push('Angular.js');
//Add First Item
language.unshift('Basic Computing')
//Delet First Item
language.shift();

// console.log(language.toString());

// console.log(language[2]);

const person = [];
person ['firstName'] = 'Milon';
person ['lastName'] = 'Hasan';
// person [3] = 35;
// console.log(person.length);
// console.log(person);



const x = [1,2,3,4];
const y = [1,2,3,4];
const p = [2,3,4];
const z = x.concat(y,p);
// console.log(z);


const a = [
    [1,2,3], [4,5,6], [2,4,6]
];
// console.log(a);
// console.log(a.flat());

language.splice(2,0,' info', 'info2');
language.splice(0,2);
console.log(language);