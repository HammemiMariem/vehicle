var Car = /** @class */ (function () {
    // Constructor initializes the properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implementation of the start method
    Car.prototype.start = function () {
        console.log("Car engine started. Details: ".concat(this.year, " ").concat(this.make, " ").concat(this.model));
    };
    return Car;
}());

// --- Execution ---

// Create an instance of the Car class
var myCar = new Car("Toyota", "Camry", 2024);

console.log("--- Vehicle Instance Created ---");
console.log("Make: ".concat(myCar.make));
console.log("Model: ".concat(myCar.model));
console.log("Year: ".concat(myCar.year));
console.log("--------------------------------");

// Call the start method
myCar.start();
