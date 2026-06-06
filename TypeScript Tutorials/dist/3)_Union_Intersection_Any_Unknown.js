"use strict";
// union_intersection_any_unknown.ts
// Focus: union |, intersection &, any, unknown
// Run: npx ts-node union_intersection_any_unknown.ts
// or: tsc union_intersection_any_unknown.ts && node union_intersection_any_unknown.js
Object.defineProperty(exports, "__esModule", { value: true });
const idA = "user-123";
const idB = 42;
function formatId(id) {
    // Narrowing with typeof
    if (typeof id === "number")
        return `#${id.toString().padStart(4, "0")}`;
    return id.toUpperCase();
}
console.log("formatId examples:", formatId(idA), formatId(idB));
const p = { name: "Kratu", age: 20 };
console.log("Person:", p);
const m = { id: 7, name: "Alex", role: "member" };
console.log("Member:", m);
// Generic merge helper that returns an intersection type
function merge(a, b) {
    return Object.assign({}, a, b);
}
const merged = merge({ id: 1 }, { name: "Merged" }); // type: {id:number} & {name:string}
console.log("Merged:", merged);
// -----------------------------
// any (opt-out of type checking)
// -----------------------------
let loose = "a string";
console.log("any length (compile-time allowed):", loose.length);
// any allows dangerous operations without compile-time errors
loose = 123;
try {
    // This compiles, but may throw or be undefined at runtime
    console.log("any risky access:", loose.toUpperCase?.());
}
catch (err) {
    console.error("runtime error from any usage:", err);
}
// Use any sparingly; prefer to mark TODOs when used
// let temp: any = fetchSomeLegacyApi(); // example pattern
// -----------------------------
// unknown (safer top type)
// -----------------------------
let value = "hello";
const d1 = { a: 1, z: true };
const d2 = { b: "ok", z: false };
console.log("Distributed intersections:", d1, d2);
// -----------------------------
// PRACTICAL PATTERN: parse JSON as unknown then validate into intersection
// -----------------------------
function parseJson(input) {
    return JSON.parse(input);
}
function isWithIdAndName(v) {
    return (typeof v === "object" &&
        v !== null &&
        "id" in v &&
        "name" in v &&
        (typeof v.name === "string"));
}
const raw = parseJson('{"id": 99, "name": "Parsed"}');
if (isWithIdAndName(raw)) {
    // raw is now typed as WithId & HasName (an intersection)
    const typed = raw;
    console.log("Parsed and validated:", typed.id, typed.name);
}
else {
    console.warn("JSON did not match expected intersection shape:", raw);
}
// -----------------------------
// SUMMARY (runtime notes)
// -----------------------------
// - Use `union` (|) when a value may be one of several types.
// - Use `intersection` (&) to compose multiple type requirements.
// - Prefer `unknown` over `any` for external/untrusted inputs; narrow before use.
// - Use `any` only when you intentionally opt out of type checking.
//# sourceMappingURL=3)_Union_Intersection_Any_Unknown.js.map