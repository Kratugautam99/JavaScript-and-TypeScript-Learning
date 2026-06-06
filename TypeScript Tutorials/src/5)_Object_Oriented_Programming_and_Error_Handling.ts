// Object-Oriented Programming (OOP) in TypeScript / JavaScript

// Confirm Function in TypeScript
const confirmationMSG: boolean = confirm("Want to proceed with OOPs?");

// Objects and Prototypes
const bestStudent = {
    fullName: "Kratu Gautam",
    age: 21,
    isGraduated: false,
    printBestStudentAge: function (): void {
        console.log(this.age);
    },
    printBestStudentGradStatus(): void {
        console.log(this.isGraduated);
    }
};

const wholeClass = {
    strength: 10,
    students: ["Kratu", "Satyarth", "Shivam"],
    printStrength(): void {
        console.log(this.strength);
    },
    printStudents(): void {
        console.log(this.students);
    }
};

// Prototype assignment (TypeScript requires casting)
Object.setPrototypeOf(wholeClass, bestStudent);

// Inheritance and Polymorphism in TypeScript / JavaScript

/* Single, MultiLevel and Hierarchical Inheritance, Polymorphism like Method Overriding but Method Overloading is not supported in TypeScript 
instead it has default parameters and variable length parameters, Super Keyword (for Method and Constructor) */

// Level 1
class Car {
    constructor(
        public brand: string = "Generic",
        public model: string = "Base",
        public year: number = 2000
    ) {}
    start(): void {
        console.log(`${this.brand} ${this.model} is starting. Year of manufacture: ${this.year}.`);
    }
}

// Level 2.1
class ElectricCar extends Car {
    constructor(brand: string, model: string, year: number, public batteryCapacity: number = 50) {  
        super(brand, model, year);
    }
    start(): void {
        super.start();
        console.log(`${this.brand} ${this.model} started silently with a battery capacity of ${this.batteryCapacity} kWh.`);
    }
}

// Level 2.2
class DieselCar extends Car {
    constructor(brand: string, model: string, year: number, public fuelTankCapacity: number = 40) {
        super(brand, model, year);
    }
    start(): void {
        super.start();
        console.log(`${this.brand} ${this.model} roars to life with a fuel tank capacity of ${this.fuelTankCapacity} liters.`);
    }
}

// Level 2.3
class HybridCar extends Car {
    constructor(
        brand: string, 
        model: string, 
        year: number, 
        public batteryCapacity: number = 30, 
        public fuelTankCapacity: number = 35
    ) {
        super(brand, model, year);
    }
    start(): void {
        super.start();
        console.log(`${this.brand} ${this.model} uses both electricity (${this.batteryCapacity} kWh) and fuel (${this.fuelTankCapacity} liters).`);
    }
}

// Level 3
class SelfDrivingCar extends ElectricCar {
    constructor(brand: string, model: string, year: number, batteryCapacity: number, public autopilotVersion: string = "v1.0") {
        super(brand, model, year, batteryCapacity);
    }
    start(): void {
        super.start();
        console.log(`${this.brand} ${this.model} engages Autopilot version ${this.autopilotVersion}.`);
    }
    // Variable-length arguments: log multiple destinations
    drive(...destinations: string[]): void {
        console.log(`${this.brand} ${this.model} is driving autonomously...`);
        destinations.forEach(d => console.log(`Heading to: ${d}`));
    }
}

// Usage
let Maruti = new Car(); 
Maruti.start();

let BYD = new ElectricCar("BYD", "Han", 2022); 
BYD.start();

let Tesla = new SelfDrivingCar("Tesla", "Model S", 2023, 120); 
Tesla.start();
Tesla.drive("Airport", "Downtown", "Charging Station");

let Ford = new DieselCar("Ford", "Endeavour", 2021, 70); 
Ford.start();

let Toyota = new HybridCar("Toyota", "Prius", 2023, 40, 45); 
Toyota.start();


// Multiple Inheritance in TypeScript / JavaScript 


// Using Mixins 
class Animal {
  eat(): void {
    console.log("Eating...");
  }
}

function Flyable<T extends new (...args: any[]) => {}>(Base: T) {
  return class extends Base {
    fly(): void {
      console.log("Flying...");
    }
  };
}

function Swimmable<T extends new (...args: any[]) => {}>(Base: T) {
  return class extends Base {
    swim(): void {
      console.log("Swimming...");
    }
  };
}

class DuckMixins extends Swimmable(Flyable(Animal)) {}

const d1 = new DuckMixins();
d1.eat();
d1.fly();
d1.swim();


// Using Interfaces 

interface Flyable {
  fly(): void;
}

interface Swimmable {
  swim(): void;
}

class DuckInterfaces implements Flyable, Swimmable {
  fly(): void {
    console.log("Duck is flying...");
  }
  swim(): void {
    console.log("Duck is swimming...");
  }
}

const d2 = new DuckInterfaces();
d2.fly();
d2.swim();


// Encapsulation in TypeScript / JavaScript

class Example {
  public publicVar: string = "I am public";
  #privateVar: string = "I am private";

  showPrivate(): void {
    console.log(this.#privateVar);
  }
}


// Abstraction in TypeScript

// Using Abstract Class
abstract class ShapeAbstract {
  abstract area(): number;
  abstract perimeter(): number;
}

// Using Interfaces
interface Shape {
  area(): number;
  perimeter(): number;
}

// Try, Catch, Finally in JS
// let a1 = 9;
// let b1 = 0;
// try {
//   if (Number.isNaN(a1) || Number.isNaN(b1)) throw new Error("One or both inputs are not valid integers");
//   console.log("Addition:", a1 + b1);
//   console.log("Subtraction:", a1 - b1);
//   console.log("Multiplication:", a1 * b1);
//   console.log("Division:", a1 / b1);
//   console.log("Modulus:", a1 % b1);
//   console.log("Exponentiation:", a1 ** b1);
// } catch (err) {
//   console.error("Arithmetic error:", err.message);
// } finally {
//   console.log("Arithmetic block finished.");
// }


// Try, Catch, Finally in TS
let a1 = 9;
let b1 = 0;
try {
  // Validate inputs
  if (Number.isNaN(a1) || Number.isNaN(b1)) {
    throw new Error("One or both inputs are not valid numbers");
  }

  console.log("Addition:", a1 + b1);
  console.log("Subtraction:", a1 - b1);
  console.log("Multiplication:", a1 * b1);

  // Division and modulus guarded against zero 
  if (b1 === 0) {
    console.warn("Division by zero detected; skipping division and modulus");
  } else {
    console.log("Division:", a1 / b1);
    console.log("Modulus:", a1 % b1);
  }

  // Exponentiation with a safety check
  if (Math.abs(b1) > 1000) {
    throw new RangeError("Exponent too large; operation aborted for safety");
  }
  try {
    console.log("Exponentiation:", a1 ** b1);
  } catch (innerErr) {
    console.warn("Exponentiation failed:", innerErr instanceof Error ? innerErr.message : String(innerErr));
  }} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error("Arithmetic error:", msg);
} finally {
  console.log("Arithmetic block finished.");
}

// Static Members in TypeScript / JavaScript
class Counter {
  static count = 0;               // static field
  static increment() {            // static method
    Counter.count++;
  }
  constructor() {
    // instance code
  }
}

Counter.increment();
console.log(Counter.count);

const c = new Counter();
// c.count // undefined


// Getters and Setters in TypeScript / JavaScript
class Person {
  private _name: string;

  constructor(name: string) {
    this._name = name;
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("name cannot be empty");
    }
    this._name = value;
  }
}

const p = new Person("Kratu");
console.log(p.name); // uses getter
p.name = "Amit";     // uses setter

// Abstract Keyword in TypeScript and Access Modifiers in TypeScript like Public, Private, Protected, Readonly
interface Repo { get(id: string): Promise<number>; }
abstract class BaseRepo implements Repo {
  abstract get(id: string): Promise<number>;
  protected log(msg: string) { console.log(msg); }
}

// Access Modifiers in JavaScript like default (public), private (#), protected (not natively supported but can be simulated with closures or naming conventions)
// class User {
//   #secret;
//   constructor(s){ this.#secret = s; }
//   getSecret(){ return this.#secret; }
// }