"use strict";
// Object-Oriented Programming (OOP) in JavaScript / TypeScript
// Confirm Function in JavaScript
const confirmationMSG = confirm("Want to proceed with OOPs?");
// Objects and Prototypes
const bestStudent = {
    fullName: "Kratu Gautam",
    age: 21,
    isGraduated: false,
    printBestStudentAge: function () {
        console.log(this.age);
    },
    printBestStudentGradStatus() {
        console.log(this.isGraduated);
    }
};
const wholeClass = {
    strength: 10,
    students: ["Kratu", "Satyarth", "Shivam"],
    printStrength() {
        console.log(this.strength);
    },
    printStudents() {
        console.log(this.students);
    }
};
// Prototype assignment (TypeScript requires casting)
Object.setPrototypeOf(wholeClass, bestStudent);
// Inheritance and Polymorphism in JavaScript / TypeScript
/* Single, MultiLevel and Hierarchical Inheritance, Polymorphism like Method Overriding but Method Overloading is not supported in JavaScript
instead it has default parameters and variable length parameters, Super Keyword (for Method and Constructor) */
// Level 1
class Car {
    brand;
    model;
    year;
    constructor(brand = "Generic", model = "Base", year = 2000) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log(`${this.brand} ${this.model} is starting. Year of manufacture: ${this.year}.`);
    }
}
// Level 2.1
class ElectricCar extends Car {
    batteryCapacity;
    constructor(brand, model, year, batteryCapacity = 50) {
        super(brand, model, year);
        this.batteryCapacity = batteryCapacity;
    }
    start() {
        super.start();
        console.log(`${this.brand} ${this.model} started silently with a battery capacity of ${this.batteryCapacity} kWh.`);
    }
}
// Level 2.2
class DieselCar extends Car {
    fuelTankCapacity;
    constructor(brand, model, year, fuelTankCapacity = 40) {
        super(brand, model, year);
        this.fuelTankCapacity = fuelTankCapacity;
    }
    start() {
        super.start();
        console.log(`${this.brand} ${this.model} roars to life with a fuel tank capacity of ${this.fuelTankCapacity} liters.`);
    }
}
// Level 2.3
class HybridCar extends Car {
    batteryCapacity;
    fuelTankCapacity;
    constructor(brand, model, year, batteryCapacity = 30, fuelTankCapacity = 35) {
        super(brand, model, year);
        this.batteryCapacity = batteryCapacity;
        this.fuelTankCapacity = fuelTankCapacity;
    }
    start() {
        super.start();
        console.log(`${this.brand} ${this.model} uses both electricity (${this.batteryCapacity} kWh) and fuel (${this.fuelTankCapacity} liters).`);
    }
}
// Level 3
class SelfDrivingCar extends ElectricCar {
    autopilotVersion;
    constructor(brand, model, year, batteryCapacity, autopilotVersion = "v1.0") {
        super(brand, model, year, batteryCapacity);
        this.autopilotVersion = autopilotVersion;
    }
    start() {
        super.start();
        console.log(`${this.brand} ${this.model} engages Autopilot version ${this.autopilotVersion}.`);
    }
    // Variable-length arguments: log multiple destinations
    drive(...destinations) {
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
// Mixins for Multiple Inheritance Simulation
class Animal {
    eat() {
        console.log("Eating...");
    }
}
function Flyable(Base) {
    return class extends Base {
        fly() {
            console.log("Flying...");
        }
    };
}
function Swimmable(Base) {
    return class extends Base {
        swim() {
            console.log("Swimming...");
        }
    };
}
class DuckMixins extends Swimmable(Flyable(Animal)) {
}
const d1 = new DuckMixins();
d1.eat();
d1.fly();
d1.swim();
class DuckInterfaces {
    fly() {
        console.log("Duck is flying...");
    }
    swim() {
        console.log("Duck is swimming...");
    }
}
const d2 = new DuckInterfaces();
d2.fly();
d2.swim();
// Encapsulation in JavaScript / TypeScript
class Example {
    publicVar = "I am public";
    #privateVar = "I am private";
    showPrivate() {
        console.log(this.#privateVar);
    }
}
// Abstraction in TypeScript
// Abstract Class
class ShapeAbstract {
}

//------------------------------
// Try, Catch, Finally in JS
//------------------------------
let a1 = 9;
let b1 = 0;
try {
  if (Number.isNaN(a1) || Number.isNaN(b1)) throw new Error("One or both inputs are not valid integers");
  console.log("Addition:", a1 + b1);
  console.log("Subtraction:", a1 - b1);
  console.log("Multiplication:", a1 * b1);
  console.log("Division:", a1 / b1);
  console.log("Modulus:", a1 % b1);
  console.log("Exponentiation:", a1 ** b1);
} catch (err) {
  console.error("Arithmetic error:", err.message);
} finally {
  console.log("Arithmetic block finished.");
}
