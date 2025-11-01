// Завдання 1
const user = {
  name: "",
  age: 0,
  greet() {
    console.log(`Привіт, мене звати ${this.name}  і мені ${this.age} років.`);
  },
};

let greetUser = user.greet;
greetUser();
greetUser = user.greet.bind(user);
greetUser('Maria', 20);
