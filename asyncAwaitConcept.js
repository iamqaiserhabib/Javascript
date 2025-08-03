//async function without await

async function f1() {
    console.log('This is the async function without await step');
    return 42; //return a promise
}

// f1()
// .then(result=>{
//     console.log(result);
// });

//async function without await but with an error
async function f2() {
    console.log('This is the async function with error');
    throw new Error('This is my error');
}

// f2()
// .catch(error =>{
//     console.log(`the error message ${error}`);
// });

//async function with resolved/rejected promise
function getInfo() {
    return new Promise((resolve, reject) => {
        const randomNumber = Math.random();
        setTimeout(() => {
            if (randomNumber < 0.5) {
                resolve(randomNumber);
            }
            else {
                reject('wrong value error');
            }
        }, 2000);
    });
};
// create async function which is calling getInfo()
async function getNumberInfo() {
    try {
        const result = await getInfo(); //async step
        console.log('Result: ', result);
    }
    catch (error){
        console.log('Error: ', error);
    }
}

// call getNumberInfo()
getNumberInfo();
