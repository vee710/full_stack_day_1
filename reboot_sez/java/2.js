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

// let userInput = prompt("do you want to continue?");
// let sum = 0;; 
// let cnt = 0;
// while (userInput!="no"){
//     sum = sum + Number(userInput);
//     cnt++;
//     userInput = prompt("do you want to continue");  
    
// }
// console.log("cnt" , cnt);
// console.log("sum" , sum);


// let i = 1;
// while (i <= 15) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log("FizzBuzz");
//     } else if (i % 5 === 0) {
//         console.log("Buzz");
//     } else if (i % 3 === 0) {
//         console.log("Fizz");
//     } else {
//         console.log(i);
//     }

//     i++;
// }



// let number = 472;
// let box = 0;

// while (number > 0) {
//     let lastDigit = number % 10;        // Get the last digit
//     box = box + lastDigit;              // Add it to the box
//     number = Math.floor(number / 10);   // Remove the last digit
// }

// console.log(`Sum of digits: ${box}`);


// let n = 1234;
// let total = 0;
// while (n!=0){
//     let rem = n%10; //4
//     total += rem; //4+3+2+1
//     n = Math.floor(n/10);//123 12 1 0
// }
// console.log(total);

