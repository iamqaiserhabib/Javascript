//Arrays
let lang = ["Java", "Javascript", "Python", "Ruby on Rails"];
//1.push
lang.push("PHP");
console.log(lang);

//2.pop
let numbers = [1,2,3,4,5];
numbers.pop();
console.log(numbers);

//3.shift
let fruits = ["Apple", "Banana", "Mangoes"];
let firstFruit = fruits.shift();
console.log(firstFruit);

//4.unshift
let colors = ["Red", "Yellow", "Green"];
colors.unshift("Blue");
console.log(colors);

//5.splice
let animals = ["Dog", "Cat", "Fish"];
animals.splice(1,1,'bear');
console.log(animals);

//6.slice
let pop = [1,2,3,4,5];
let newpop = pop.slice(1,4);
console.log(newpop);

//7.concat
let fruit = ["Apple", "Banana", "Mangoes"];
let vegitable = ["Onion", "Cucumber"];
let newArray = fruit.concat(vegitable);
console.log(newArray);

//8.indexOf
let color = ["Red", "Yellow", "Green", "Red"];
let firstRedIndex = color.indexOf("Red");
console.log(firstRedIndex);
let secondRedIndex = color.indexOf("Red",2);
console.log(secondRedIndex);

//9.includes
let test = ["Admin", "Customer", "Seller"];
let flag = test.includes("Admin");
console.log(flag);

//10.forEach
let num = [1,2,3,4,5,6,7];
num.forEach((e) =>{
    console.log(e);
})