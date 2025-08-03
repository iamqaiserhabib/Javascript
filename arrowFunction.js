const square = num => num * num;
const result = square(5);
console.log(result);

const msg = () => 'Hello Js';
console.log(msg());

const add = (a,b) => a + b;
console.log(add(4,5));

const person = {
    firstName: 'Qasier',
    lastName: 'Habib'
}
const getFullName = person => `${person.firstName} ${person.lastName}`;
const fullName = getFullName(person);
console.log(fullName);

const greet = (username='guest', age=0) => `Hello ${username}! you are ${age} years old`;
const g1 = greet();
console.log(g1);

const g2 = greet('Tom', 30);
console.log(g2);

//rest parameteres ... varargs
const sum = (...numbers) => numbers.reduce((acc,num) => acc+num,0);
const total = sum(1,2,3,4,5);
console.log(total);

const browserInfo = (browser = 'Chrome', ...details) => {
    console.log(`Browser: ${browser}`);
    console.log('other details:', details);
};
browserInfo();
browserInfo('firefox', '115.11', 'mozilla', 'headless');

//max number using math
const findMaxNumber = (a,b,c) => {
    return Math.max(a,b,c);
}
const maxValue = findMaxNumber(10,20,30);
console.log(maxValue);
