//1.every()
let num = [1,2,3,4,5,30];
let flag = num.every((e) => e < 10);
console.log(flag);

//2.some()
let number = [1,2,3,4,5,30];
let fg = number.some((e) => e % 2 === 0);
console.log(fg);

//3.find() Return first element that satisfy the condition
let numb = [1,2,3,4,5];
let fe = numb.find((e) => e % 2 === 0);
console.log(fe);

//4.indexOf()
let arry = ["apple", "banana", "orange","mango"];
let indexOf_str = arry.indexOf("orange");
console.log(indexOf_str);

//5.lastIndexOf()
let fruits = ["apple", "banana", "orange","mango","apple"];
let lastIndexOf_str = fruits.lastIndexOf("apple");
console.log(lastIndexOf_str);

//6.reverse()
let frts = ["apple", "banana", "orange","mango","apple"];
let reverseFruits = frts.reverse();
console.log(reverseFruits);

//7.sort()
let products = ["macbook","imac","samsung","canon"]
let proSort = products.sort();
console.log(proSort);