/*Variables and Data Types in JavaScript
Variables are used to store data in JavaScript. You can declare a variable using the var, let, or const keyword. JavaScript supports various data types, including:*/

var name = "Kratu Gautam"; // String
let age = 20; // Integer
let budget = 9847.50; // Float
let isStudent = true; // Boolean
let NoVal = null; // Null
let UnVal = undefined; // Undefined
biggie = BigInt("567"); // BigInt
biggie2 = 123n; // BigInt using 'n' suffix

const student = {
  name: "Kratu Gautam",
  age: 20,
  isEnrolled: true,
}; // Object

student["name"] = "Kratu Y. Gautam"; // Accessing object property using bracket notation
console.log("Name:", name);
console.log("Age:", age);
console.log("Budget:", budget);
console.log("Is Student:", isStudent);
console.log("No Value:", NoVal);
console.log("Undefined Value:", UnVal);
console.log("BigInt Value 1:", biggie);
console.log("BigInt Value 2:", biggie2);
console.log("Student Object:", student);
const message = "All Variables of Different Data Types have been declared and logged!";

// Variable declarations without initialization
me1;
var me2;
let me3;
//const me4; will return an error because const variables must be initialized at the time of declaration.


if (typeof alert !== "undefined") {
  // Alert the message if alert is available (e.g., in browsers)
  alert(message);
} else {
  // Otherwise, log the message to the console (e.g., in Node.js)
  console.log(message);
}