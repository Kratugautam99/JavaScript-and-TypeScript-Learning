// Compact examples showing arrays, tuples, readonly, 2D arrays, array-of-objects, and enums.

// Enums

// String Enum (recommended when values must be stable)
export enum Status {
  New = "NEW",
  InProgress = "IN_PROGRESS",
  Done = "DONE",
}

// Numeric Enum (has reverse mapping at runtime)
export enum Direction {
  Up,    // 0
  Down,  // 1
  Left,  // 2
  Right, // 3
}

// Basic array types

// Two equivalent ways to type an array of numbers
export const numsA: number[] = [1, 2, 3];
export const numsB: Array<number> = [4, 5, 6];

// Array of strings
export const names: string[] = ["Alice", "Bob", "Charlie"];

// Readonly arrays (prevent mutation)
export const readonlyNames: readonly string[] = ["X", "Y", "Z"];
export const readonlyNums: ReadonlyArray<number> = [10, 20, 30];

// Using const assertion to get a readonly tuple literal
export const COLORS = ["red", "green", "blue"] as const; // readonly ["red","green","blue"]

// Array of objects
export interface Product {
  id: number;
  name: string;
  price: number;
  inStock?: boolean; // optional property
}

export const products: Product[] = [
  { id: 1, name: "Pen", price: 5.5, inStock: true },
  { id: 2, name: "Notebook", price: 25 },
];

// UI-friendly options (label/value)
export const productOptions = products.map(p => ({ label: p.name, value: p.id }));


// 2D arrays

// Matrix of Numbers (2D array)
export const matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
];

// Fixed-size 2D tuple example (rows of 3 numbers)
export type Row3 = [number, number, number];
export const fixedMatrix: Row3[] = [
  [1, 2, 3],
  [4, 5, 6],
];


// Tuples

// Simple tuple with optional element
export type MaybeFlag = [string, number, boolean?];
export const exampleTuple1: MaybeFlag = ["id-1", 100];
export const exampleTuple2: MaybeFlag = ["id-2", 200, true];

// Named tuple style (type alias with descriptive names)
export type ItemTuple = [name: string, price: number];
export const item1: ItemTuple = ["Mug", 12.99];

// Enum utilities
// Get enum values (string enums are straightforward)
export const STATUS_VALUES: Status[] = Object.values(Status) as Status[];

// For numeric enums, filter out reverse mappings
export const DIRECTION_VALUES: Direction[] = Object.values(Direction)
  .filter(v => typeof v === "number") as Direction[];

// Convert enum to label/value pairs (useful for selects)
export const statusOptions = STATUS_VALUES.map(v => ({ label: v.replace(/_/g, " "), value: v }));

// Utility helpers
export const isValidStatus = (v: unknown): v is Status => STATUS_VALUES.includes(v as Status);
export const findProductById = (id: number): Product | undefined => products.find(p => p.id === id);

/////////////////////////
// Example usages 
/////////////////////////


console.log(numsA, numsB);
console.log(readonlyNames[0]); // read is allowed
// readonlyNames.push("new") // error: Property 'push' does not exist on type 'readonly string[]'

console.log(matrix[0]?.[1]); // 2
console.log(exampleTuple2[2]); // true

console.log(STATUS_VALUES);
console.log(DIRECTION_VALUES);