//var
var x = 10;
function test(){
    var y = 20;
}
console.log(x);

var pop = "hi js";
function rel(){
    var top = "hello js";
    console.log(top)
}
rel()
console.log(pop)

var browser = "Chrome";
var browser = "Firefox";
console.log(browser)

//issue with the var variable
var flag = "Naveen"
var t1 = 4;
if(t1 > 3){
    var flag = "Usman"
}
console.log(flag) //Usman

//let variable
let name = "Ahmad";
let salary = 12;
if (salary > 5){
    let msg = "Hey the salary is received";
    console.log(msg);
}
// console.log(msg)

let len = 3;
len = 4;
console.log(len);

//const variable
const a = 4;
// a = 5;
console.log(a)