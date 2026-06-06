// union_intersection_any_unknown.ts
// Focus: union |, intersection &, any, unknown
// Run: npx ts-node union_intersection_any_unknown.ts
// or: tsc union_intersection_any_unknown.ts && node union_intersection_any_unknown.js

// -----------------------------
// UNION TYPES (|)
// -----------------------------
type ID = string | number;
type Primitive = string | number | boolean;

const idA: ID = "user-123";
const idB: ID = 42;

function formatId(id: ID): string {
  // Narrowing with typeof
  if (typeof id === "number") return `#${id.toString().padStart(4, "0")}`;
  return id.toUpperCase();
}

console.log("formatId examples:", formatId(idA), formatId(idB));

// -----------------------------
// INTERSECTION TYPES (&)
// -----------------------------
type HasName = { name: string };
type HasAge = { age: number };

// Intersection composes both shapes
type Person = HasName & HasAge;

const p: Person = { name: "Kratu", age: 20 };
console.log("Person:", p);

// Intersections with more complex types
type WithId = { id: ID };
type Member = WithId & HasName & { role: "member" | "admin" };

const m: Member = { id: 7, name: "Alex", role: "member" };
console.log("Member:", m);

// Generic merge helper that returns an intersection type
function merge<T extends object, U extends object>(a: T, b: U): T & U {
  return Object.assign({}, a, b);
}
const merged = merge({ id: 1 }, { name: "Merged" }); // type: {id:number} & {name:string}
console.log("Merged:", merged);

// -----------------------------
// any (opt-out of type checking)
// -----------------------------
let loose: any = "a string";
console.log("any length (compile-time allowed):", loose.length);

// any allows dangerous operations without compile-time errors
loose = 123;
try {
  // This compiles, but may throw or be undefined at runtime
  console.log("any risky access:", loose.toUpperCase?.());
} catch (err) {
  console.error("runtime error from any usage:", err);
}

// Use any sparingly; prefer to mark TODOs when used
// let temp: any = fetchSomeLegacyApi(); // example pattern

// -----------------------------
// unknown (safer top type)
// -----------------------------
let value: unknown = "hello";

// Cannot access members directly — compiler error if uncommented:
// console.log(value.length); // Error: Object is of type 'unknown'

// Demonstrate distributed intersection with unions
type U1 = { a: number } | { b: string };
type U2 = { z: boolean };
type Distributed = U1 & U2; // becomes ({a:number; z:boolean} | {b:string; z:boolean})

const d1: Distributed = { a: 1, z: true };
const d2: Distributed = { b: "ok", z: false };
console.log("Distributed intersections:", d1, d2);

// -----------------------------
// PRACTICAL PATTERN: parse JSON as unknown then validate into intersection
// -----------------------------
function parseJson(input: string): unknown {
  return JSON.parse(input);
}

function isWithIdAndName(v: unknown): v is WithId & HasName {
  return (
    typeof v === "object" &&
    v !== null &&
    "id" in v &&
    "name" in v &&
    (typeof (v as any).name === "string")
  );
}

const raw = parseJson('{"id": 99, "name": "Parsed"}');
if (isWithIdAndName(raw)) {
  // raw is now typed as WithId & HasName (an intersection)
  const typed: WithId & HasName = raw;
  console.log("Parsed and validated:", typed.id, typed.name);
} else {
  console.warn("JSON did not match expected intersection shape:", raw);
}

// -----------------------------
// SUMMARY (runtime notes)
// -----------------------------
// - Use `union` (|) when a value may be one of several types.
// - Use `intersection` (&) to compose multiple type requirements.
// - Prefer `unknown` over `any` for external/untrusted inputs; narrow before use.
// - Use `any` only when you intentionally opt out of type checking.
