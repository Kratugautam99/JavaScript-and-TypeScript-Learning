"use strict";
// TypeScript translation of the provided JavaScript example.
// Compile with: tsc variables_data_types.ts
// Run in Node (if compiled) or include in a TS-enabled project.
Object.defineProperty(exports, "__esModule", { value: true });
// -----------------------------
// Primitives with explicit types
// -----------------------------
const nameStr = "Kratu Gautam";
let age = 20;
let budget = 9847.50;
let isStudent = true;
let noVal = null;
let unVal = undefined;
// BigInt examples (use `n` suffix or BigInt constructor)
const biggie = BigInt("567");
const biggie2 = 123n;
const student = {
    name: "Kratu Gautam",
    age: 20,
    isEnrolled: true,
};
// update property using bracket or dot notation
student.name = "Kratu Y. Gautam";
// -----------------------------
// Variables declared but not initialized
// -----------------------------
// me1: unknown; // Allowed in JS but not in TS
var me2; // var still allowed but avoid in modern TS
let me3; // declared with let
// const must be initialized at declaration in TypeScript
// const me4: string; // Error: const declarations must be initialized
// -----------------------------
// Logging
// -----------------------------
console.log("Name:", nameStr);
console.log("Age:", age);
console.log("Budget:", budget);
console.log("Is Student:", isStudent);
console.log("No Value:", noVal);
console.log("Undefined Value:", unVal);
console.log("BigInt Value 1:", biggie);
console.log("BigInt Value 2:", biggie2);
console.log("Student Object:", student);
const message = "All Variables of Different Data Types have been declared and logged!";
// -----------------------------
// Environment-aware notification
// -----------------------------
if (typeof window !== "undefined" && typeof window.alert === "function") {
    // Browser environment
    window.alert(message);
}
else if (typeof globalThis !== "undefined" && typeof globalThis.console !== "undefined") {
    // Node or other non-browser environment
    console.log(message);
}
// -----------------------------
// Notes
// -----------------------------
// - TypeScript enforces types at compile time; types are erased at runtime.
// - Prefer `const` for values that do not change and `let` for mutable bindings.
// - Avoid using `var` in modern TypeScript code; use it only when necessary for legacy reasons.
// - Use `unknown` instead of `any` when you want to accept any value but still force explicit narrowing before use.
//# sourceMappingURL=2)_Data_Typing_on_Variables.js.map