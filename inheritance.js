//Multiple inheritance is not allowed in javascript
//multilevel inheritance is allowed in javascript
class Automobile{
    constructor(chasisNumber){
        this.chasisNumber = chasisNumber;
    }
    useAeroDynamics(){
        console.log("Automobile.....Aerodynamics");
    }
}
//parent (super class)
class Vehicle extends Automobile{
    constructor(make, model, year){
        super(3000);
        this.make = make;
        this.model = model;
        this.year = year;
    }
    getInfo(){
        return `${this.make}, ${this.model}, ${this.year}`;
    }
    startEngine(){
        console.log("Starting Engine....!"+ this.make);
    }
    stopEngine(){
        console.log("Stop Engine....!");
    }
}
//child (sub class)
class Car extends Vehicle{
    constructor(make, model, year, fuelType){
        super(make, model, year); //call the parent class constructor
        this.fuelType = fuelType;
    }
    driveCar(){
        console.log("Driving the car...!"+ this.model+" "+ this.fuelType);
    }
}
//child (sub class)
class Truck extends Vehicle{
    constructor(make, model, year, loadingCapacity){
        super(make, model, year); //call the parent class constructor
        this.loadingCapacity = loadingCapacity;
    }
    driveTruck(){
        console.log("Driving the truck...!"+ this.model + " capacity "+ this.loadingCapacity);
    }
}
//creating the object (instances): new keyword
const car = new Car("Honda", "Civic", 2023, "Petrol");
const truck = new Truck("Tata", "Sumo", 2020, 100);

car.startEngine();
car.driveCar();Z
car.useAeroDynamics();
truck.driveTruck();
truck.startEngine();
console.log(car.getInfo());
console.log(truck.getInfo());
console.log(car.chasisNumber);
