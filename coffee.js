//Start the coffee machine -2sec
//Grind coffee beans -1
//Boil water - 1.5
//Pour boiling water into a cup -0.5
//Add ground coffee to the cup -0.3
//Stir the coffee -0.3
//Enjoy your coffee!

function startCoffeeMachine(callback){
    console.log('Starting the coffee machine...');
    setTimeout(function(){
        console.log('Coffee machine is ready!');
        callback('Coffee machine is ready!');
    }, 2000);
};

function grindCofeeBeans(callback){
    console.log('Grinding coffee beans...!');
    setTimeout(function(){
        console.log('Coffee beans are ground!');
        callback('Ground beans!');
    }, 1000);
};

function boilWater(callback){
        console.log('Boiling water...!');
        setTimeout(function(){
            console.log('Water is boiled!');
            callback('Boiled water!');
        }, 1500);
};

function pourBoilingWater(boilWater, callback){
    console.log('Pouring boiling water into a cup...!');
    setTimeout(function(){
        console.log('Boiling water is poured into a cup!');
        callback(boilWater + ' in cup');
    }, 500);
};

function addCoffeeToCup(groundCoffee, callback){
    console.log('Adding ground cofee to the cup....');
    setTimeout(function(){
        console.log('Ground coffee is added to the cup!');
        callback('Coffee is added to'+ groundCoffee);
    }, 300);
};

function stirCoffee(coffeeInCup, callback){
    console.log('Stirring the coffee...!');
    setTimeout(function(){
        console.log('Coffee is stirred!');
        callback('Enjoyed'+ coffeeInCup);
    }, 300);
};

function enjoyCoffee(finalCoffee){
    console.log('Enjoying my '+ finalCoffee)
}

//callback hell
startCoffeeMachine(function(coffeeMachineStatus){
    grindCofeeBeans(function(groundCoffee){
        boilWater(function(boiledWater){
            pourBoilingWater(boiledWater, function(waterInCup){
                addCoffeeToCup(groundCoffee, function(coffeeInCup){
                    stirCoffee(coffeeInCup, function(finalCoffee){
                        enjoyCoffee(finalCoffee);
                    })
                })
            })
        })
    })
})