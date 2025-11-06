// Завдання 1
const user = {
  name: "Марія",
  age: 20,
  greet() {
    console.log(`Привіт, мене звати ${this.name}  і мені ${this.age} років.`);
  },
};

let greetUser = user.greet;
greetUser();
greetUser = user.greet.bind(user);
greetUser();

// Завдання 2
function introduce() {
  console.log(`Мене звати ${this.name} і мені ${this.age} років.`);
}

const person = {
  name: "Софія",
  age: 20,
};

introduce.call(person);

// Завдання 3
function showFullNameAndCity(surname, city) {
  console.log(`Повне ім'я: ${this.name} ${surname}, Місто: ${city}`);
}

const user1 = {
  name: "Анна",
};

showFullNameAndCity.apply(user1, ["Коваленко", "Львів"]);

// Завдання 4
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2);
const triple = multiply.bind(null, 3);

console.log("Подвоєння 5:", double(5));
console.log("Потроєння 5:", triple(5));  

// Завдання 5
const counter = {
  count: 0,
  increment() {
    this.count++;
  },
  decrement() {
    this.count--;
  },
  show() {
    console.log(`Поточний рахунок: ${this.count}`);
  },
};

counter.increment();
counter.increment();
counter.show(); 

const inc = counter.increment;
inc();
inc();
counter.show(); 

const fixedInc = counter.increment.bind(counter);
fixedInc();
fixedInc();
counter.show(); 