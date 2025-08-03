class Car{
    minSpeed = 100;
    constructor(make, model) {
        this.make = make;
        this.model = model;
    }
    startEngine(){
        console.log("Staring engine....for the car");
    }
}
class Audi extends Car{
    minSpeed = 200;
    //overridin method
    startEngine(){
        console.log("Staring Engine.....for Audi");
    }

    autoParking(){
        console.log("Audi.....Auto parking");
    }
}

const audi = new Audi();
audi.startEngine();
audi.autoParking();
console.log(audi.minSpeed);

const car = new Car();
car.startEngine();