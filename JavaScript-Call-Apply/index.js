// JavaScript Call And Apply Method

const greenLine = {
  bus: 'Green Line Poribohon',
  bCode: 'GL',
  ticket: [],
  book(setNumber, name) {
    console.log(
      `${name} booked a seat on ${this.bus} ticket ${this.bCode}-${setNumber}`
    );
    this.ticket.push({ticketInfo:`${this.bCode}-${setNumber}`,name})
  },
};

greenLine.book('c1','Mehidhe Hasan')
greenLine.book('c2', ' Hasan');

// console.log(greenLine);


const shohagh = {
  bus: 'Shohagh Poribohon',
  bCode: 'SH',
  ticket:[],
}

const book = greenLine.book;

// book('B1', 'Kausar Hasan');

book.call(shohagh, 'B1', 'Kausar Hasan');
book.call(shohagh, 'B1', 'Nadir Hasan');
book.call(greenLine, 'B4', 'Shovo Hasan');


const hanif = {
  bus: 'Hanif Poribohon',
  bCode: 'HN',
  ticket: [],
};
book.call(hanif, 'B4', 'Atik Hasan');

// APPLY
const ticketData = ['B2', 'Milon Hasan Mehide'];
book.apply(greenLine, ticketData);
book.apply(hanif, ['A2', 'Mehide Milon']);

// BIND METHOD

// const ticket = book.bind(shohagh);
// ticket('E2', 'MEHIDE HASAN');

const ticket = book.bind(shohagh,'E1');
ticket( 'Aboul HASAN');
ticket( 'Milon HASAN');

const person = {
  firstName: 'Milon',
  lastName: 'Hasan',
  display: function () {
    return console.log(this.firstName + ' ' + this.lastName);
  },
};
const display = person.display();
