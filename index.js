// Завдання 1. Інформація про фільм
const movie = {
  title: 'Inception',
  director: 'Christopher Nolan',
  year: 2010,
  details: {
    genre: 'Sci-Fi',
    duration: 148,
    rating: 8.8,
  },
};

const {
  title,
  director: directorName,
  year,
  details: { genre, rating },
  country = 'Unknown',
} = movie;

console.log(title);
console.log(directorName);
console.log(year);
console.log(genre);
console.log(rating);
console.log(country);

// Завдання 2. Робота з масивами та Spread
const frontend = ['HTML', 'CSS', 'JavaScript'];
const backend = ['Node.js', 'Express', 'MongoDB'];

const frontendCopy = [...frontend];
console.log(frontendCopy);

const fullStack = [...frontend, ...backend];
console.log(fullStack);

const fullStackExt = ['Git', ...frontend, ...backend, 'Docker'];
console.log(fullStackExt);

frontend.push(...backend);
console.log(frontend);

// Завдання 3. Rest та деструктуризація
const order = {
  id: 105,
  customer: 'Olha',
  product: 'Laptop',
  price: 1200,
  discount: 100,
  status: 'completed',
  delivery: 'Nova Poshta',
};

const { id, customer, product, ...additionalInfo } = order;

console.log(id);
console.log(customer);
console.log(product);
console.log(additionalInfo);

function calculateTotal(...args) {
  let sum = 0;
  for (let num of args) {
    sum += num;
  }
  return sum;
}

console.log(calculateTotal(2, 74, 5, 65, 89));
console.log(calculateTotal(4, 8));
console.log(calculateTotal(41, 52, 57, 3, 0, 84, 743, 96));

// Завдання 4. Arrow Functions
const calculateDiscount = (price, discount) => price - discount;
console.log(calculateDiscount(4500, 150));
console.log(calculateDiscount(7855, 445));

const getInitials = (firstName, lastName) =>
  firstName.charAt(0) + '.' + lastName.charAt(0) + '.';
console.log(getInitials('Maksym', 'Riabov'));
console.log(getInitials('Magnus', 'Carlsen'));

const createUser = (name, age, city) => ({ name, age, city });
const newUser = createUser('Andrii', 47, 'Kherson');
const anotherUser = createUser('Iryna', 36, 'Lviv');
console.log(newUser);
console.log(anotherUser);

// Завдання 5. Callback Functions
function checkTemperature(temperature, onHot, onCold) {
  if (temperature >= 25) {
    onHot();
  } else if (temperature < 25) {
    onCold();
  } else {
    console.log('Invalid input');
  }
}

function showHotMessage() {
  console.log('It`s quite hot, isn`t it?');
}

function showColdMessage() {
  console.log('It`s not too hot today');
}

checkTemperature(15, showHotMessage, showColdMessage);
checkTemperature(
  33,
  function () {
    console.log('It`s quite hot, isn`t it?');
  },
  function () {
    console.log('It`s not too hot today');
  }
);
