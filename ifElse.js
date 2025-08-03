// function checkAge(age){
//     if(age>=18){
//         console.log("You are old enough to vote.")
//     }
//     else{
//         console.log("You are not old enough to vote.")
//     }
// }
// checkAge(10)
// checkAge(79)

// //Multiple if else
// function checkNumber(number){
//     if(number > 0){
//         console.log("Number is +ve");
//     }
//     else if(number < 0){
//         console.log("Number is -ve");
//     }
//     else{
//         console.log("Zero number found.")
//     }
// }
// checkNumber(1)
// checkNumber(-9)
// checkNumber(0)

// //Nested if-else
// function checkGrade(score){
//     let grade;
//     if(score >= 90){
//         grade = 'A'
//     }
//     else{
//         if(score >= 80 ){
//             grade = 'B'
//         }
//         else{
//             if(score >= 70){
//                 grade = 'C'
//             }
//             else{
//                 grade = 'D'
//             }
//         }
//     }
//     console.log(grade)
// }
// checkGrade(70)
// checkGrade(35)

//Launch Browser
// let browser = "Chrome";
// if(browser == "Chrome"){
//     console.log("launch chrome browser")
// }
// if(browser == "edge"){
//     console.log("launch edge browser")
// }
// if(browser == "firefox"){
//     console.log("launch firefox browser")
// }
// else{
//     console.log("plz pass the right browser")
        
//     }
//output 
// launch chrome browser
// plz pass the right browser

//if-elseif
let browser = "Chrome";
if(browser == "Chrome"){
    console.log("launch chrome browser")
}
else if(browser == "edge"){
    console.log("launch edge browser")
}
else if(browser == "firefox"){
    console.log("launch firefox browser")
}
else{
    console.log("plz pass the right browser")
        
    }