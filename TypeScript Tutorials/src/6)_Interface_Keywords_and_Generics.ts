// Demonstrate the Interface Keywords like Partial, Required, Pick, Omit with runtime examples
// ---------------------------------------------------------------------------------------
interface User {
  id: string;
  name: string;
  email?: string; // optional
  isAdmin: boolean;
  age?: number;
}

// 1. Partial makes all properties optional
type UserUpdate = Partial<User>;

// 2. Required makes all properties required
type UserComplete = Required<User>;

// 3. Pick selects a subset of properties
type UserPublic = Pick<User, "id" | "name">;

// 4. Omit removes properties
type UserNoAdmin = Omit<User, "isAdmin">;

// Example functions using the types
function updateUser(original: User, patch: UserUpdate): User {
  return { ...original, ...patch };
}

function ensureComplete(u: User): UserComplete {
  if (u.email == null || u.age == null) {
    throw new Error("Missing required fields");
  }
  // Type assertion because we validated at runtime
  return u as UserComplete;
}

// Example Base User
const baseUser: User = { id: "u1", name: "Kratu", isAdmin: false };

// Demo of Partial 
const patched = updateUser(baseUser, { email: "kratu@example.com" });
console.log("Patched user:", patched);

// Demo of Required
try {
  const complete = ensureComplete(patched); // will throw because age missing
  console.log("Complete user:", complete);
} catch (e) {
  console.log("ensureComplete failed:", (e as Error).message);
}

// Demo of Pick 
const publicUser: UserPublic = { id: baseUser.id, name: baseUser.name };
console.log("Public user:", publicUser);

// Demo of Omit
const noAdminUser: UserNoAdmin = { id: baseUser.id, name: baseUser.name, email: "x@x.com", age: 30 };
console.log("No-Admin user:", noAdminUser);

// Demonstrate Generics in TypeScript
// ---------------------------------------------------------------------------------------

// 1. Basic generic function
function identity<T>(value: T): T {
  return value;
}

// Usage
const num = identity<number>(42);
const str = identity("hello"); // type inferred as string


// 2. Generic interfaces and type aliases
interface Box<T> {
  value: T;
  createdAt: Date;
}

type Pair<T, U> = { first: T; second: U; };

const numberBox: Box<number> = { value: 100, createdAt: new Date() };
const mixedPair: Pair<string, boolean> = { first: "ok", second: true };

// 3. Generic classes
class Stack<T> {
  private items: T[] = [];

  push(item: T) {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  size(): number {
    return this.items.length;
  }
}

const stringStack = new Stack<string>();
stringStack.push("a");
stringStack.push("b");
const top = stringStack.pop(); // typed as string | undefined

// 4. Generic constraints with extends
interface HasLength {
  length: number;
}

function logLength<T extends HasLength>(arg: T): T {
  console.log("length:", arg.length);
  return arg;
}

logLength("hello"); // string has length
logLength([1, 2, 3]); // array has length
// logLength(123); // Error: number has no length

// 5. Default generic type parameters
type Result<T = string> = { ok: boolean; data: T };

const r1: Result = { ok: true, data: "default string" };
const r2: Result<number> = { ok: true, data: 123 };

// 6. Generic functions with multiple type parameters
function mapPair<A, B>(pair: Pair<A, A>, fn: (x: A) => B): Pair<B, B> {
  return { first: fn(pair.first), second: fn(pair.second) };
}

const p = mapPair({ first: 1, second: 2 }, (n) => n.toString()); // Pair<string, string>

// 7. keyof, indexed access, and mapped types
function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: "Alice", active: true };
const nameVal = pluck(user, "name"); // inferred as string

// Mapped type example: make all properties optional
type Partialize<T> = { [K in keyof T]?: T[K] };
type PartialUser = Partialize<typeof user>;


// 8. Conditional types and inference
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnwrapPromise<Promise<number>>; // number
type B = UnwrapPromise<string>; // string


// 9. Generic constraints using union and overload patterns
function combine<T extends string | number>(a: T, b: T): T {
  // simple runtime behavior: if both are strings, concatenate; else add numbers
  if (typeof a === "string" && typeof b === "string") {
    return (a + b) as T;
  }
  // @ts-ignore - safe because T is number here
  return ((a as unknown as number) + (b as unknown as number)) as T;
}

const s = combine("a", "b"); // "ab"
const n = combine(1, 2); // 3

// 10. Generic utility types and composition
type ReadonlyProps<T> = { readonly [K in keyof T]: T[K] };
type ReadonlyUser = ReadonlyProps<{ id: number; name: string }>;

// Example: pick specific keys
type PickProps<T, K extends keyof T> = { [P in K]: T[P] };
type UserNameOnly = PickProps<typeof user, "name">;


// 11. Variadic tuple types (modern TS)
function tuple<T extends unknown[]>(...args: T): T {
  return args;
}

const t1 = tuple(1, "a", true); // inferred as [number, string, boolean]

// -----------------------------
// 12. Practical Example
// -----------------------------
// Topic: Generic repository pattern (simplified)
interface Entity {
  id: string;
}

class Repository<T extends Entity> {
  private store = new Map<string, T>();

  save(entity: T) {
    this.store.set(entity.id, entity);
  }

  getById(id: string): T | undefined {
    return this.store.get(id);
  }

  list(): T[] {
    return Array.from(this.store.values());
  }
}

type Product = { id: string; name: string; price: number };
const productRepo = new Repository<Product>();
productRepo.save({ id: "p1", name: "Pen", price: 10 });

// -----------------------------
// 13. Common pitfalls and tips
// -----------------------------
// - Avoid overusing generics when a concrete type suffices.
// - Prefer type inference; only annotate when necessary.
// - Use constraints to provide helpful compiler errors.
// - Keep generic arity small (1-3 type params) for readability.
// - Use descriptive type parameter names when helpful: TItem, TKey, TValue.