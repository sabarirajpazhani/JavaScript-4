function print(n) {
  if (n == 0) {
    return;
  }
  console.log("hello");
  print(n - 1);
}

print(10);

//indirect recursion
function a(n) {
  if (n == 0) {
    return;
  }
  console.log("Hello 2");
  b(n - 1);
}
function b(n) {
  if (n == 0) {
    return;
  }
  console.log("Hello 1");
  a(n - 1);
}

a(3);

//---------------------------------
//tail recursion
function tail(n, acc = 0) {
  if (n === 0) return acc;
  return tail(n - 1, acc + n);
}

console.log(tail(2));

function factorial(n) {
  if (n == 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
const result = factorial(4);
console.log(result);
<<<<<<< HEAD

let arr = [1, 2, 3, 4, 5];
arr.copyWithin(1, 3); // from index 3 to end copied to index 0
console.log(arr); // [4, 5, 3, 4, 5]

arr.sort((a, b) => a - b);
console.log(arr);

arr.sort((a, b) => b - a);
console.log(arr);

console.log(arr.toString());

const arr1 = ["R", "A", "J"];
console.log(arr1.reduceRight((acc, cur) => acc + cur));

console.log(Array.from(123456));

// const num = 12345;
let s = 0;
function sum(num) {
  if (num === 0) {
    return;
  }

  let r = num % 10;
  s += r;
  num /= 10;

  sum(num);

  return Math.floor(s);
}

console.log(sum(123));

/*You are given an array of employees:

js
Copy
Edit
const employees = [
  { name: "Sabari", salary: 25000 },
  { name: "Subha", salary: 30000 },
  { name: "Arun", salary: 28000 }
];
🔹 Increase each employee’s salary by 10% and return a new array with updated salaries using map().*/

const employees = [
  { name: "Sabari", salary: 25000 },
  { name: "Subha", salary: 30000 },
  { name: "Arun", salary: 28000 },
];

// employees.forEach(
//   (emp)=>emp.salary= emp.salary*0.10+emp.salary
// )
// const employee = employees.map((emp)=>emp);

// console.log(employee);\

const emp = employees.map((val, index, arr) => {
  return {
    name: arr[index].name,
    salary: arr[index].salary * 0.1 + arr[index].salary,
  };
});

console.log(emp);

/*Question 1: Format and Extract Using map()
Problem:
You are given an array of user objects. Write a function that returns an array of strings like: "Sabari - 22 years".

js
Copy
Edit
const users = [
  { name: "Sabari", age: 22 },
  { name: "Subha", age: 21 },
  { name: "Vishnu", age: 23 }
];

// Output: ["Sabari - 22 years", "Subha - 21 years", "Vishnu - 23 years"]*/

const users = [
  { name: "Sabari", age: 22 },
  { name: "Subha", age: 21 },
  { name: "Vishnu", age: 23 },
];

const user = users.map(
  (val, index, arr) => `${arr[index].name} - ${arr[index].age} years`
);
console.log(user);

// Map to Object
const map = new Map();
map.set("name", "Sabari");
map.set("age", 21);
map.set("Active", true);
// map.set("name", "Sabari");

console.log(map);

const obj = Object.fromEntries(map);
console.log(obj);

//Object to Map
const map1 = new Map(Object.entries(obj));
// console.log(map1);
console.log(Object.entries(obj));
console.log(map.entries());

//Map to set
const set = new Set([...map]);
console.log(set);
console.log(Array.isArray([...map]));

//sets
const mySet = new Set([1, 1, 2, 3, 4, 4, 5]);
console.log(mySet);
const arr2 = Array.from(mySet);
console.log(arr2);

// set to Object
const object = Object.fromEntries(mySet.entries());
console.log(object);

const arr11 = Object.entries(object);
console.log(arr11);

/*1. Capitalize Each Word
Write a function that capitalizes the first letter of each word in a sentence.
jsCopyEditcapitalizeSentence("hello world from js"); // Output: "Hello World From Js" */

function jsCopyEditcapitalizeSentence(str) {
  const string = str.split(" ");
  console.log(string);
  return string
    .map((val, index, arr) => {
      return val[0].toUpperCase() + val.slice(1);
    })
    .join(" ");
}

console.log(jsCopyEditcapitalizeSentence("hello world from js"));

/*Write a function that counts the number of vowels in a string.
jsCopyEditcountVowels("JavaScript is awesome"); // Output: 7 */

function jsCopyEditcountVowels(str) {
  let vowels = ["a", "e", "i", "o", "u"];
  let strArr = Array.from(str);
  let count = 0;
  strArr.forEach((val, arr) => {
    if (vowels.includes(val)) {
      count++;
    }
  });
  return count;
}

console.log(jsCopyEditcountVowels("JavaScript is awesome"));

/*3. Filter Prime Numbers
Write a function that filters out the prime numbers from an array.
jsCopyEditfilterPrimes([1, 2, 3, 4, 5, 6, 7, 8, 9]); // Output: [2, 3, 5, 7] */

function jsCopyEditfilterPrimes(arr) {
  let Result = [];
  for (let i of arr) {
    if (isPrime(i)) {
      Result.push(i);
    }
  }
  return Result;
}

function isPrime(n) {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}

console.log(jsCopyEditfilterPrimes([1, 2, 3, 4, 5, 6, 7, 8, 9]));

/*4. Palindrome Checker
Write a function that checks if a string is a palindrome (same forward and backward).
jsCopyEditisPalindrome("racecar"); /*/

function jsCopyEditisPalindrome(str) {
  const tempStr = str.split("").reduceRight((acc, val) => acc + val);
  if (tempStr === str) {
    return true;
  } else {
    return false;
  }
}

console.log(jsCopyEditisPalindrome("racecar"));
=======
>>>>>>> 0f39dbbdd71e8912c4f2663ca333c2114b1c8218
