//! Learning Advance Js Object

const nayok = {
  name: 'milon',
  id: 121,
  address: 'movie cinema',
  isSingle: true,
  friends: ['milon', 'hasan', 'mehide', 'khan'],
  movies: [
    { name: 'no 1', year: 2015 },
    { name: 'King khan', year: 2018 },
  ],
  act: function () {
    console.log('Acting Like Shakip khan');
  },
  car: {
    baran: 'tesla',
    price: 5000000,
    bade: 2024,
    menuFacturer: {
      name: 'tesla',
      ceo: 'Elon Mask',
      country: 'Usa',
    },
  },
};

// console.log(student.car);
nayok.act();
