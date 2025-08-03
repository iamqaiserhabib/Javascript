//1.Map
let numbers = [1,2,3];
let doubleNumbers = numbers.map((e) => e * 2);
console.log(doubleNumbers);

// F - C
let fahTemp = [32,68,86,104,212];

function fahToCel(fah){
    return (fah - 32) * (5/9);
}

let celTemp = fahTemp.map(fahToCel);
console.log(celTemp);

//2.Filter
let num = [1,2,3,4,5,6,7,8,9,10];
let evenNumber = num.filter((e) => e % 2 === 0);
console.log(evenNumber);

let employee = [
    {name:"bob", age:90, gender:"male"},
    {name:"john", age:56, gender:"male"},
    {name:"lisa", age:33, gender:"female"},
    {name:"peter", age:22, gender:"male"},
    {name:"rohan", age:55, gender:"male"}
]
let famaleEmployeeOver30 = employee.filter((emp) => {
    return emp.gender === "female" && emp.age > 30;
});
console.log(famaleEmployeeOver30);

//3.Reduce
let numb = [1,2,3,4,5];
let sum = numb.reduce((acc,num) => acc+num,0);
console.log(sum);

//max number in an array
let top = [45,34,22,88,99];
let maxNumber = top.reduce((max,num) => {
    if(num > max){
        return num;
    }
    else{
        return max;
    }
}, top[0]);
console.log(maxNumber)

//Cart example
let cart = [
    {name:"Jeans", price:1000},
    {name:"Shoes", price:700},
    {name:"Hat", price:900},
    {name:"Shirt", price:200},
    {name:"Belt", price:600}
];
let totalPrice = cart.reduce((total,item) => total+item.price,0);
console.log(totalPrice);