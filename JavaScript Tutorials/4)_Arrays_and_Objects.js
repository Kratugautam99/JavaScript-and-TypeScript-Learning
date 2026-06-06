// Arrays and Objects in JavaScript: Methods and Manipulation

// Base array
let arr = [10, 20, 30, 40, 50];

// --- Adding & Removing ---
arr.push(60);        // add at end
console.log("push:", arr);

arr.pop();           // remove from end
console.log("pop:", arr);

arr.unshift(5);      // add at start
console.log("unshift:", arr);

arr.shift();         // remove from start
console.log("shift:", arr);

// --- Searching ---
console.log("indexOf(30):", arr.indexOf(30));
console.log("lastIndexOf(40):", arr.lastIndexOf(40));
console.log("includes(20):", arr.includes(20));

// --- Slicing & Splicing ---
console.log("slice(1, 3):", arr.slice(1, 3));
arr.splice(2, 1, 99); // remove 1 at index 2, insert 99
console.log("splice:", arr);

// --- Iteration Helpers ---
arr.forEach((val, idx) => console.log(`forEach ${idx}: ${val}`));

let mapped = arr.map(val => val * 2);
console.log("map:", mapped);

let filtered = arr.filter(val => val > 20);
console.log("filter:", filtered);

let reduced = arr.reduce((sum, val) => sum + val, 0);
console.log("reduce:", reduced);

let found = arr.find(val => val > 20);
console.log("find:", found);

let foundIndex = arr.findIndex(val => val > 20);
console.log("findIndex:", foundIndex);

console.log("every > 0:", arr.every(val => val > 0));
console.log("some > 40:", arr.some(val => val > 40));

// --- Sorting ---
let nums = [3, 1, 4, 2];
console.log("sort:", nums.sort());
console.log("reverse:", nums.reverse());

// --- Joining ---
console.log("join('-'):", arr.join("-"));
console.log("toString:", arr.toString());

// --- Flattening ---
let nested = [1, [2, [3, 4]]];
console.log("flat:", nested.flat(2));
console.log("flatMap:", arr.flatMap(val => [val, val * 2]));

// --- Creation Helpers ---
console.log("Array.from('hello'):", Array.from("hello"));
console.log("Array.of(7, 8, 9):", Array.of(7, 8, 9));

const message = "Array methods executed. Check console for output.";
if (typeof alert !== "undefined") {
  alert(message);
} else {
  console.log(message);
}
