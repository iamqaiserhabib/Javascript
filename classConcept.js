class Car{
    constructor(name, price, model, color){
        this.name = name;
        this.price = price;
        this.model = model;
        this.color = color;
    }

    // constructor(name){
    //     this.name = name;
    //     this.price = price;
    //     this.model = model;
    //     this.color = color;
    // }

    refuel(){
        console.log(this.name+ " Car is refueled");
    }
}

//new keyword: to create an object
const c1 = new Car("BMW", 100, "520d", "Black");
console.log(c1.name);
console.log(c1.price);
console.log(c1.model);
console.log(c1.color);
c1.refuel();

// const c3 = new Car("Audi");
// console.log(c3.name);