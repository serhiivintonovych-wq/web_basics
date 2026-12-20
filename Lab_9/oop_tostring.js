// Завдання 2 ЛР №9: 3+ класи (ES6) та наслідування
class Vehicle {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return `Транспортний засіб: ${this.name}`;
  }
}

class Car extends Vehicle {
  constructor(name, fuelType) {
    super(name);
    this.fuelType = fuelType;
  }
  fuelInfo() {
    return `${this.describe()}, тип пального: ${this.fuelType}`;
  }
}

class Sedan extends Car {
  constructor(name, fuelType, doors) {
    super(name, fuelType);
    this.doors = doors;
  }
  fullInfo() {
    return `${this.fuelInfo()}, дверей: ${this.doors}`;
  }
}

const sedan = new Sedan("Toyota Camry", "Гібрид", 4);
console.log(sedan.fullInfo());

// Завдання 3 ЛР №9: toString(), "[object Object]" та "[object Array]"
const obj = {};
const arr = [1, 2, 3];

console.log("({}).toString():", obj.toString());
console.log("[1, 2, 3].toString():", arr.toString());
console.log("Object.prototype.toString.call(arr):", Object.prototype.toString.call(arr));
