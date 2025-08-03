//synchronous vs asynchronous

//synchronous - code is executed one after another
// console.log("Start");
// for(let i=0; i<3; i++){
//     console.log(i);
// }
// console.log("End");

//asynchronous - code is executed simultaneously
console.log("Start");
setTimeout(() => {
    console.log("Timeout is done");
}, 2000);
console.log("End");