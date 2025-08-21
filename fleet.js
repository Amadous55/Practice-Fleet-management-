

class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
  }

  // Increase mileage by a positive distance
  drive(distance) {
    if (typeof distance !== "number" || distance <= 0) {
      console.warn("drive(distance): distance must be a positive number");
      return;
    }
    this.mileage += distance;
  }

  // Human-friendly summary
  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) — ${this.mileage.toLocaleString()} miles`;
  }
}


const car = new Vehicle("car", "Toyota", "Camry", 2020);       
const truck = new Vehicle("truck", "Ford", "F-150", 2018, 45000);
const bike = new Vehicle("motorcycle", "Honda", "CBR500R", 2023, 1200);







class Car extends Vehicle {
  constructor(make, model, year, mileage = 0, doors = 4) {
    super("car", make, model, year, mileage);
    this.doors = doors;
  }
  getDetails() {
    return `${super.getDetails()} — ${this.doors} doors`;
  }
}

class Truck extends Vehicle {
  constructor(make, model, year, mileage = 0, capacityTons = 1) {
    super("truck", make, model, year, mileage);
    this.capacityTons = capacityTons;
  }
  getDetails() {
    return `${super.getDetails()} — capacity ${this.capacityTons} tons`;
  }
}

class Motorcycle extends Vehicle {
  constructor(make, model, year, mileage = 0, hasABS = true) {
    super("motorcycle", make, model, year, mileage);
    this.hasABS = hasABS;
  }
  getDetails() {
    return `${super.getDetails()} — ABS: ${this.hasABS ? "yes" : "no"}`;
  }
}

// Try them
const c = new Car("Hyundai", "Elantra", 2022);
const t = new Truck("Isuzu", "NQR", 2019, 78000, 4.5);
const m = new Motorcycle("Yamaha", "MT-07", 2024, 300, true);

c.drive(220);
t.drive(640);
m.drive(45);

console.log(c.getDetails());
console.log(t.getDetails());
console.log(m.getDetails());