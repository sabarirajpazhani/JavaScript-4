let arr = [1, 2, 3, 4, 5, 6];

//for of loop
for (let value of arr) {
  console.log(value);
}

console.log("--------------------");
//foreach
arr.forEach((value1, index) => {
  console.log(value1, index);
});

//map()
console.log(arr.map((a) => a * 2));

console.log(
  arr.map((num) => {
    console.log(num);
  })
);
const map = new Map(arr.entries());
console.log(map);

//With Regular Function vs Arrow Function
function isEven(num) {
  return num % 2 == 0;
}
console.log(arr.filter(isEven));

console.log(arr.filter((num) => num % 2 == 0));

//----------------------------------------------------
const words = [
  "   apple",
  "ball   ",
  "angle",
  "   bill",
  "cat",
  "dog",
  "eat",
  "ant",
];

const obj = {};
const letter = words.map((x) => x.trim()[0]);
const count = letter.reduce((acc, val)=>{
    acc[val]=(acc[val]||0)+1
    return acc;
},{})
console.log(count);

console.log(letter);