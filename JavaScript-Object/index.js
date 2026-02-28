
// JavaScript Object

const newSymb = Symbol ('key1');
const mobaileModel = {
    //key: value
    brand: 'Oppo',
    model: 'A60',
    processor: 'Snapdragon Gen 3',
    camera: ['200MP', '12MP', '12MP'],
    hasZoomcamera: true,
    'selfie camera MP': 12,
    [newSymb]:'MyKey1',
    brandModel: function(){

        return `Mobile Brand Is ${this.brand} and Model is ${this.model}`;
    },
    battray:{
        mah:5000,
    }
    
};

console.log(mobaileModel);

console.log(mobaileModel.battray.mah);


console.log(mobaileModel.brandModel());


mobaileModel.model = 'I Phone 16 pro Max'

Object.freeze(mobaileModel)

// mobaileModel.model = 'I Phone 17 pro Max'

// console.log(mobaileModel.hasOwnProperty('camera'));

// console.log(Object.keys(mobaileModel));

// console.log(Object.values(mobaileModel));

// console.log(mobaileModel[ 'selfie camera MP']);

// console.log(mobaileModel[ newSymb]);



const obj1 = {
    a: 1,
    b: 2,
    c: 3,
}
const obj2 = {
    p: 1,
    q: 2,
    r: 3,
}
const obj3 = {
    x: 1,
    y: 2,
    z: 3,
}

// const objFinal = Object.assign({},obj1,obj2,obj3);
// const objFinal = Object.assign(,obj1,obj2,obj3);

const objFinal = {...obj1,...obj2,...obj3};

console.log(objFinal);

function Person ( first, last){
    this.firstName = first,
    this.lastName = last;
}

const person1 = new Person( 'Mehide', 'Hasan');

const person2 = new Person( 'Hasan', 'Milon');
console.log(person1);
console.log(person2);