function print(){
    console.log("hi");
}

function print(name){
    console.log("hi"+ name);
}

function print(name, age){
    console.log("hi " + name + " age " + age);
}

//calling: 
//output:hi undefined age undfined
print("Qaiser", 29);

function displayBrowserInfo(browserName, browserVersion, remoteExecution){
    if(typeof browserVersion === 'number' && typeof remoteExecution === 'boolean'){
        console.log(`browser: ${browserName}, version: ${browserVersion}, execution: ${remoteExecution}`);
    }
    else if(typeof browserVersion === 'number'){
        console.log(`browser: ${browserName}, version: ${browserVersion}`);
    }
    else{
        console.log(`browser: ${browserName}`);
    }
}
displayBrowserInfo('chrome', 115, true);
displayBrowserInfo('chrome', 115);
displayBrowserInfo('firefox');

