//1.functions declaration
function add(a,b){
    return a+b;
}

function print(){
    console.log("hi this is print function in js");
}

const sum = add(5,6);
console.log(sum);

print();

//2.functions expressions: Anonymous funtion
const multiply = function(x,y){
    return x*y;
}
const multi = multiply(5,6);
console.log(multi);

//3.Arrow function expression
const divide = (t1,t2) => t1/t2;
const div = divide(6,2);
console.log(div);

//4.function constructor
const substract = new Function('a','b','return a-b');
const sub = substract(6,2);
console.log(sub);

//5.IIFE(Immdeitely Invoked Function Expression)
(function(){
    console.log("server is up n running on port 3000");
})
();

//6.Generate function
//function* and yield keyword
function* generateNumberSequence(){
    yield 1;
    yield 2;
    yield 3;
    yield 4;
}
const generator = generateNumberSequence();
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);
console.log(generator.next().value);

//7.Anonymous function
//no specific name
const numbers = [1,2,3,4,5];
const squareNumber = numbers.map((e) => {
    return e * e;
})
console.log(squareNumber);

//8.Recursive function
function factorial(n){
    if(n==0 || n==1){
        return 1;
    }
    else{
        return n * factorial(n-1);
    }
}
console.log(factorial(5));

//Higher-order function
//A function which takes one or more function as an argument
function addition(a,b){
    return a+b;
}
function operate(funcName,a,b){
    return funcName(a,b);
}
const s = operate(addition,4,5);
console.log(s);