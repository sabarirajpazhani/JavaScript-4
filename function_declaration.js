function greets() {
  console.log("Hello Makkale!!");
}

greets();

//Hoisted
sayHello();
function sayHello() {
  console.log("Hello Boyssss...!");
}

//scope
let b = 120;
function test() {
  let a = 10;
  b = 100; //----> override the b values
  console.log(a);
  console.log(b);
}
// console.log(a); ----> not worked
test();
console.log(b);

//default parameter
function add(a, b = 2) {
  return a + b;
}

let result = add(10);
console.log(result);

//Rest Parameter (...)
function sum(a, ...num) {
  console.log("a -> ", a);
  console.log("...num --> ", num);
  return num.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2, 3, 4, 5));

// {
//   function say(msg) {
//     console.log("1st:", msg);
//   }

//   function say(msg, extra) {
//     console.log("2nd:", msg, extra);
//   }
// }
// say("Hi");

//higher order function
function multiplier(x) {
  return function (y) {
    return x * y;
  };
}

const multi = multiplier(2);
console.log(multi(5));
