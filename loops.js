//forloop
//1to10
for(let i=1; i<=10; i++){
    console.log(i);
}
console.log("-------------");
//for-of-loop
const array = [1,2,3,4,5];
for(const e of array){
    console.log(e);
}
console.log("-------------");
//
for(let i=0; i<array.length; i++){
    console.log(array[i]);
}
console.log("-------------");
//while loop
let p=1;
while(p<=10){
    console.log(p);
    p++;
}
console.log("-------------");
//do-while loop
let h=1;
do{
    console.log(h);
    h++;
}
while(h<=10);
console.log("-------------");
let g=5;
while(g<=100){
    console.log(g);
    if(g%5 == 0){
        console.log("hi------bye");
        break;
    }
    g++;
}

console.log("-------------");
const browser = ["chrome","edge","firefox","safari"];
for(const e of browser){
    console.log(e);
    if(e == "edge"){
        console.log("launch edge browser");
        break;
    }
}
console.log("-------------");
//for-in loop on an object
const user = {
    name : "John Doe",
    age : 30,
    city : "New York"
}
for(const key in user){
    console.log(key +":"+ user[key]);
}