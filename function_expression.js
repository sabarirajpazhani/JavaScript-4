const greet = function () {
  console.log("Hello Thamizha!!!");
};

greet();

//copy a function to another variable
function num() {
  console.log(12345);
  console.log(this);
}
const number = num;

// globalThis.number();
num();

//anonymous function
const sum = function (a, b) {
  console.log(a + b);
};
sum(1, 2);

//Named Function Expression
const multiple = function multipleFunc(a, b) {
  console.log(a * b);
};
multiple(2, 3);

// Immediately Invoked Function Expression (IIFE)
(function () {
  console.log("Hello Thamizha !!");
})();
//--> named and without parameter
(function test() {
  console.log("Hello Boi");
})();
//with parameter
(function test1(name) {
  console.log(name);
})("Gislen");

// Module Pattern
const counter = (function () {
  let count = 0;
  return {
    increment: () => ++count,
    decreement: () => --count,
    value: () => value,
  };
})();

console.log(counter.increment());

const users = [
  { name: "Alice", active: true },
  { name: "Bob", active: false },
  { name: "Carol", active: true },
];

const result = [];

users.forEach((num) => {
  if (num.active == true) {
    result.push(num.name);
  }
});

console.log(result);
// print the output as array which contains only active is true.

// function add() {
//   console.log(this);
// }
// const obj = {
//   name: "sabar",
//   add,
// };

// obj.add();
// add();

//nested arrow function
const add = (a) => (b) => (c) => a + b + c;
console.log(add(1)(2)(3));

const s = new Set();
s.add(120);
s.add(10);
s.add(20);
s.add();
s.add();
s.add(true);

console.log(s);

const arr = [...s];
console.log(arr);

const mySet = new Set(arr);
console.log(mySet);

const obj = Object.fromEntries(mySet.entries());

console.log(obj);

const arr2 = [1, 2, 3, 4];
console.log(Array.from(mySet));

const object = {
  name: "sabari",
  age: 99,
};

const map = new Map(Object.entries(object));
console.log(map);

const obj1 = Object.fromEntries(map);
console.log(obj1);

const arr1 = Object.entries(object);
console.log(arr1);
const arrValues = Object.values(object);
console.log(arrValues);
