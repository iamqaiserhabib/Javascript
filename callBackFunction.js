//call back function: is a function which pass as an argument to another function
// async call/task: once this task is completed -- then only call back function will be called

//basic callback
function greet(name, callback){
    console.log("hello"+ name);//normal sync/task: could be async call/api
    callback();
}
//callback function
function welcome(){
    console.log("Welcome!!!!!!!");
}

greet("Hassam", welcome);

//callback with async function:
function printInfo(name, callback){
    //async function/task/step
    setTimeout(function() {
        console.log("printing info for "+ name);
        callback("call me back!");
    }, 1000); //diley of 1000ms/1sec
}
//callback
function displayMessage(msg){
    console.log(msg);
}

printInfo("Asad", displayMessage);


function fetchUserData(userId, callback){
    setTimeout(function() {
        const users = {
            1 : {id: 1, name: "Hamza"},
            2 : {id: 2, name: "Tom"}
        };
        const user = users[userId];
        if(user){
            callback(null, user);
        }
        else{
            callback("User not found", null);
        }
    }, 2000);
}

function handleUserData(error, user){
    if(error){
        console.error("Error: ", error);
    }
    else{
        console.log("User: ", user);
    }
}

fetchUserData(1, handleUserData);