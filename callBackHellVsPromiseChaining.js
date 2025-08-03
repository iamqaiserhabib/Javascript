function startCoffeeMachine() {
    return new Promise((resolve) => {
        console.log('Starting the coffee machine...');
        setTimeout(function () {
            console.log('Coffee machine is ready!');
            resolve('Coffee machine is ready!');
        }, 2000);
    });
};

function grindCofeeBeans() {
    return new Promise((resolve) => {
        console.log('Grinding coffee beans...!');
        setTimeout(function () {
            console.log('Coffee beans are ground!');
            resolve('Ground beans!');
        }, 1000);
    });
}

function boilWater() {
    return new Promise((resolve) => {
        console.log('Boiling water...!');
        setTimeout(function () {
            console.log('Water is boiled!');
            resolve('Boiled water!');
        }, 1500);
    });
}

function pourBoilingWater(boiledWater) {
    return new Promise((resolve) => {
        console.log('Pouring boiling water into a cup...!');
        setTimeout(function () {
            console.log('Boiling water is poured into a cup!');
            resolve(boiledWater + ' in cup');
        }, 500);
    });
}

function addCoffeeToCup(waterInCup) {
    return new Promise((resolve) => {
        console.log('Adding ground coffee to the cup...');
        setTimeout(function () {
            console.log('Ground coffee is added to the cup!');
            resolve('Coffee is added to ' + waterInCup);
        }, 300);
    });
}

function stirCoffee(coffeeInCup) {
    return new Promise((resolve) => {
        console.log('Stirring the coffee...!');
        setTimeout(function () {
            console.log('Coffee is stirred!');
            resolve('Enjoyed ' + coffeeInCup);
        }, 300);
    });
}

function enjoyCoffee(finalCoffee) {
    console.log('Enjoying my ' + finalCoffee);
}

// Promise chaining:
startCoffeeMachine()
    .then((coffeeMachineStatus) => {
        console.log(coffeeMachineStatus);
        return grindCofeeBeans();
    })
    .then((groundCoffee) => {
        console.log(groundCoffee);
        return boilWater();
    })
    .then((boiledWater) => {
        console.log(boiledWater);
        return pourBoilingWater(boiledWater);
    })
    .then((waterInCup) => {
        console.log(waterInCup);
        return addCoffeeToCup(waterInCup);
    })
    .then((coffeeInCup) => {
        console.log(coffeeInCup);
        return stirCoffee(coffeeInCup);
    })
    .then((finalCoffee) => {
        enjoyCoffee(finalCoffee);
    })
    .catch((error) => {
        console.log('Error occurred', error);
    });
