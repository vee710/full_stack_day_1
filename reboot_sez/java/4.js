// let a = console.log("abc");
// let b = Math.sin(90);
// console.log(b);
// console.log(Math.sin(123)); //-0.45


// let xyz = calc(2,4);
// const res =  calc(5,4);
// console.log(res);


// function countAs(word){
// let i = 0;
// let cnt = 0;
// while(i<word.length){
//     if (word[i]==="a"){
//         cnt++;
//     }
//     i++;
// }
// return cnt; //console.log(cnt);
// }
// let a = countAs("abcda");
// console.log(a);


// function greet (){
//     console.log("Hello");
// }
// greet();
// greet();


// function f(){
//     console.log("Inside");
// }
// console.log("Start");


// function add(a,b){
//     return a+b;
// }
// const x = add(2,3);
// console.log(x);
// console.log(add(10.5)*2);


// function f (n){
//     console.log(n*2);
// }
// const y = f(5);
// console.log(y);


// function g(){
//     return 1;
//     console.log("never");
// }
// console.log(g());


// const square = (n) => n*n;
// console.log(square(6));


// const isEven = (n) => {
//     return n%2==0;
// }
// console.log(isEven(0));
// console.log(isEven(7));


// function h(){
//     let z = 10;
// }
// h();
// console.log(z);


// function greet (name){
//     console.log("Hi " + name);
// }
// greet();


// function isEven (n){
//     if (n%2==0){
//         return true;
//     } else{
//         return false;
//     }
// }
// console.log(isEven(8));
// console.log(isEven(7));


// function sumTo(n){
//     let total = 0;
//     for (let i =1; i<=n; i++){
//         total+=i
//     }
//     return total;
// }
// console.log(sumTo(4));
// console.log(sumTo(10));


// function double(n){
//     return n*2;
// }
// const double2 = (n) => n*2;
// console.log(double(21)); //arrow function
// console.log(double2(21));


// function square(n){
//     return n*n;
// }
// console.log(square(9));


// function area(l,b){
//     return l+b;
// }
// console.log(area(5,3));


// function isEven(n){
//     if (n%2==0){
//         return true;
//     }else{
//         return false;
//     }
// }
// console.log(isEven(7));


// function largest (a,b){
//     if (a>b){
//         return a;
//     }else{
//         return b;
//     }
// }
// console.log(largest(8,12));


// function grade(m){
//     if(m>=90){return "A"}
//     else if(m>=75){return "B"}
//     else if(m>=60){return "C"}
//     else if(m>=40){return "D"}
//     else{return "F"}
// } 
// console.log(grade(68));


// function sumTo(n){
//     let total = 0;
//     for (let i = 1; i<=n; i++){
//         total+=i;
//     }
//     return total;
// }
// console.log(sumTo(10));


// function factorial(n){
//     let total = 1;
//     for(let i = 1;
//         i<=n;
//         i++){
//             total *= i;
//         }
//     return total;
// }
// console.log(factorial(5));


// function cToF(c){
//     return (c*9/5)+32;
// }
// console.log(cToF(40));
// const cToF = (c ) => (c*9/5)+32;
// console.log(cToF(40));


// function isPrime(n){
//     if(n<2){
//         return false;
//     }
//     for (let i = 2; i<n; i++){
//         if(n%i===0){
//             return false;
//         }
//     }
//     return true;    
// }
// console.log(isPrime(13)); 
// console.log(isPrime(15));


// function sumDigits(n){
//     let total = 0;
//     while(n>0){
//         total += n%10;
//         n= Math.floor(n/10);
//     }
//     return total;
// }
// console.log(sumDigits(472));