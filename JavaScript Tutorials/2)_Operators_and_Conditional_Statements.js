// Operators and Conditional Statements in JavaScript: Examples and Usage
// (Includes parse functions, arithmetic, assignment, comparison, logical, bitwise,
// string, type, 'in' / 'not in' examples, and switch/case usage)

// Prompt user for two numbers
let aStr = prompt("Enter first number (a):");
let bStr = prompt("Enter second number (b):");

// Parse using different functions
let aInt = parseInt(aStr);
let bInt = parseInt(bStr);

let aFloat = parseFloat(aStr);
let bFloat = parseFloat(bStr);

let aNum = Number(aStr);
let bNum = Number(bStr);

let jsonStr = '{"x": ' + aStr + ', "y": ' + bStr + '}';
let parsedJSON = JSON.parse(jsonStr);

let dateStr = prompt("Enter a date (YYYY-MM-DD):");
let timestamp = Date.parse(dateStr);

// Log all parsed values
console.log("parseInt:", aInt, bInt);
console.log("parseFloat:", aFloat, bFloat);
console.log("Number():", aNum, bNum);
console.log("JSON.parse:", parsedJSON);
console.log("Date.parse:", timestamp);

// Use parsed integers for operations
let a = aInt;
let b = bInt;

// Arithmetic Operators
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);
console.log("Exponentiation:", a ** b);

// Assignment Operators
let x = a;
x += b;
x -= b;
x *= b;
x /= b;
console.log("Final x after assignments:", x);

// Comparison Operators
console.log("a == b:", a == b);
console.log("a === b:", a === b);
console.log("a != b:", a != b);
console.log("a !== b:", a !== b);
console.log("a > b:", a > b);
console.log("a < b:", a < b);
console.log("a >= b:", a >= b);
console.log("a <= b:", a <= b);

// Logical Operators
console.log("a > 0 && b > 0:", a > 0 && b > 0);
console.log("a > 0 || b > 0:", a > 0 || b > 0);
console.log("!(a > b):", !(a > b));

// Bitwise Operators
console.log("a & b:", a & b);
console.log("a | b:", a | b);
console.log("a ^ b:", a ^ b);
console.log("~a:", ~a);
console.log("a << 1:", a << 1);
console.log("a >> 1:", a >> 1);
console.log("a >>> 1:", a >>> 1);

// String Operators
let str = "Sum is: ";
str += (a + b);
console.log(str);

// Conditional (Ternary) Operator
let result = (a > b) ? "a is greater" : "b is greater or equal";
console.log("Ternary Result:", result);

// Type Operators
console.log("typeof a:", typeof a);
console.log("typeof str:", typeof str);

// Other Operators
let obj = { value: 42, name: "Kratu" };
console.log("value in obj:", "value" in obj); // true
delete obj.value;
console.log("After delete:", obj);

// -----------------------------
// 'in' and 'not in' examples
// -----------------------------

// 'in' operator checks for property existence in object (or index in array)
const person = { name: "Kratu", age: 20 };
console.log("'name' in person:", "name" in person); // true
console.log("'salary' in person:", "salary" in person); // false

// 'not in' is expressed with logical NOT
console.log("'salary' not in person:", !("salary" in person)); // true

// For arrays: 'in' checks numeric indices, not values
const arr = ["apple", "banana", "cherry"];
console.log("0 in arr (index 0 exists):", 0 in arr); // true
console.log("'banana' in arr (value) using 'in'?:", "banana" in arr); // false

// To check values in arrays use includes() or indexOf()
console.log("arr includes 'banana':", arr.includes("banana")); // true
console.log("arr does not include 'grape':", !arr.includes("grape")); // true

// Example: safe property access after checking 'in'
if ("age" in person) {
  console.log("Person age (checked):", person.age);
}

// -----------------------------
// Conditional Statements (if / else if / else)
// -----------------------------
if (a > b) {
  console.log("IF: a is greater than b");
} else if (a < b) {
  console.log("ELSE IF: a is less than b");
} else {
  console.log("ELSE: a and b are equal");
}

// -----------------------------
// switch / case examples
// -----------------------------

// 1) Simple switch on a string result
const comparison = (a > b) ? "greater" : (a < b) ? "less" : "equal";
switch (comparison) {
  case "greater":
    console.log("Switch: a is greater than b");
    break;
  case "less":
    console.log("Switch: a is less than b");
    break;
  case "equal":
    console.log("Switch: a and b are equal");
    break;
  default:
    console.log("Switch: unknown comparison");
}

// 2) switch with numeric cases (example: remainder)
const rem = a % 3;
switch (rem) {
  case 0:
    console.log("Switch remainder: divisible by 3");
    break;
  case 1:
    console.log("Switch remainder: remainder 1");
    break;
  case 2:
    console.log("Switch remainder: remainder 2");
    break;
  default:
    console.log("Switch remainder: unexpected");
}

// 3) switch(true) pattern for range checks (use sparingly)
switch (true) {
  case (a === b):
    console.log("Switch(true): a equals b");
    break;
  case (a > b):
    console.log("Switch(true): a greater than b");
    break;
  case (a < b):
    console.log("Switch(true): a less than b");
    break;
  default:
    console.log("Switch(true): fallback");
}

// 4) switch with fall-through (multiple cases handled the same)
const grade = (a >= 90) ? "A" : (a >= 75) ? "B" : (a >= 50) ? "C" : "F";
switch (grade) {
  case "A":
    console.log("Excellent (A)");
    break;
  case "B":
  case "C":
    console.log("Passing grade (B or C)");
    break;
  case "F":
    console.log("Failing grade (F)");
    break;
  default:
    console.log("Unknown grade");
}

// -----------------------------
// Example: using 'in' with JSON-parsed object
// -----------------------------
if ("x" in parsedJSON && "y" in parsedJSON) {
  console.log("Parsed JSON has x and y:", parsedJSON.x, parsedJSON.y);
} else {
  console.log("Parsed JSON missing x or y");
}

// -----------------------------
// Final message / alert
// -----------------------------
const message = "All operators, conditionals, 'in'/'not in', and switch/case examples executed. Check console for output.";
if (typeof alert !== "undefined") {
  alert(message);
} else {
  console.log(message);
}
