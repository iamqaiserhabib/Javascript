//It's used for handling multiple promises and resolving with first fulfilling/resolved promise, 
//However, unlike promise.race(), promise.any does not reject immediately when the first promise reject
//Instead, it's waits untill atleast one promise fulfilled/resolved

const getMessage = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("Get message from API 1");
        }, 500);
    });
};

const getUsers = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            reject("Error: User data could not be fetched!");
        }, 200);
    });
};

const getProducts = ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            resolve("Product Info cound not be fetched!");
        }, 1000);
    });
};

Promise.any([getMessage(), getUsers(), getProducts()])
.then(result =>{
    console.log("First successful result: ", result); //Will log first resolved promise result
})
.catch(error =>{
    console.log("All promises rejected: ", error);//Will log the all rejection reasons if all promises reject
})