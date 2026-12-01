// let marks = 90;

// if (marks>=80 && marks <= 89){
//     console.log("B");
// }

// if (marks>=80 || marks <= 89){
//     console.log("B");
// }  

// if(true){
//     console.log("B");
// }
//  ////these three statements are true 

// let abc = 10; 
// if(true){
//     console.log(abc);  //locally scoped
// }
// console.log(abc); //globally scoped




// let i = 0;
// while(i<10){
//     console.log("hello",i);
//     i++;
// }


// let i = 1;
// while(i>=10){
//     console.log(10*i);
//     i++;
// }


// let i = 1;
// let sum = 0;
// while (i<=50){
//     sum = sum+i;
//     i++;
// }
// console.log(sum);


// let userInput = Number(prompt("enter your age"));
// console.log(userInput);
// console.log(typeof userInput);

let userInput = prompt("do you want to continue?");
let sum = 0;; 
let cnt = 0;
while (userInput!="no"){
    sum = sum + Number(userInput);
    cnt++;
    userInput = prompt("do you want to continue");  
    
}
console.log("cnt" , cnt);
console.log("sum" , sum);
