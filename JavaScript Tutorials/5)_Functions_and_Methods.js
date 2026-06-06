// Various types of Functions and Methods in JavaScript

// --- Function Declaration ---
function greet(name) {
  console.log("Hello, " + name);
}
greet("Kratu");

// --- Function Expression ---
const add = function(a, b) {
  return a + b;
};
console.log("Add:", add(5, 3));

// --- Arrow Function ---
const multiply = (a, b) => a * b;
console.log("Multiply:", multiply(4, 6));

// --- Anonymous Function (inline callback) ---
setTimeout(function() {
  console.log("Anonymous function executed after 1 second");
}, 1000);

// --- Function Constructor (rarely used) ---
const subtract = new Function("a", "b", "return a - b;");
console.log("Subtract:", subtract(10, 4));

// --- Immediately Invoked Function Expression (IIFE) ---
(function() {
  console.log("IIFE runs immediately!");
})();

// --- Higher-Order Function (function taking another function) ---
function operate(a, b, callback) {
  return callback(a, b);
}

// Async-Await Function with Promises
function fetchDataPromise(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) resolve({ id, value: "promise-data" });
      else reject(new Error("invalid id"));
    }, 300);
  });
}
async function runAsyncFlow() {
  try {
    const a = await fetchDataPromise(3); // waits for fulfillment
    console.log("Async/await got:", a);
    const b = await fetchDataPromise(a.id + 1);
    console.log("Async/await chained:", b);
  } catch (err) {
    console.error("Async/await error:", err);
  }
}
runAsyncFlow();

console.log("Operate with add:", operate(7, 2, add));
console.log("Operate with multiply:", operate(7, 2, multiply));

// --- Function Methods: call, apply, bind ---
function introduce(greeting, punctuation) {
  console.log(`${greeting}, my name is ${this.name}${punctuation}`);
}

const person = { name: "Kratu" };

// call: pass arguments individually
introduce.call(person, "Hi", "!");

// apply: pass arguments as array
introduce.apply(person, ["Hello", "..."]);

// bind: create new function with bound context
const boundIntro = introduce.bind(person, "Hey there");
boundIntro("?");

// --- Default Parameters ---
function power(base, exponent = 2) {
  return base ** exponent;
}
console.log("Power:", power(5)); // 25

// --- Rest Parameters ---
function sumAll(...nums) {
  return nums.reduce((acc, val) => acc + val, 0);
}
console.log("SumAll:", sumAll(1, 2, 3, 4, 5));

// --- Returning Functions (Closure) ---
function makeCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}
const counter = makeCounter();
console.log("Counter:", counter()); // 1
console.log("Counter:", counter()); // 2
message = "All functions and methods executed. Check console for output.";
if (typeof alert !== "undefined") {
  alert(message);
} else {
  console.log(message);
}