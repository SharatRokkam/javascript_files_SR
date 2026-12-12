// console.log(50 + 50)
// alert("Hi Everyone")
// prompt("Enter your name")

// Variables: just like a container or box that stores the values..
// There are three ways :
// 1. var 2. let 3. const
// var can redeclared and reinitialized..
//
// var score = 99;

// var score; //redeclaration
// score = 100 //reinitialisation

// console.log(score)
// let email = "test@gmail.com"
// email = "new@gmail.com"
// console.log(email)

// let cannot redeclared but we can reinitialized

// const marks = 23;

// const cannot be redeclared and neither we can reinitialize.

// Data Types
// Primitive

// 1. Number
// let marks = 55;
// let degree = 34.5;

// 2. String
// const greeting = "good morning";
// const star_employee_of_the_month = "No one";

// 3. Boolean
// let isStudent = true;

// 4. Null -
// let myName = null;

// 5. Symbol - unique element
// let newKey = Symbol(100);
// let newKey1 = Symbol(100)

// console.log(newKey === newKey1)

// 6. Undefined
// let water;
// console.log(water)

// 7. BigInt
// let largeNum = BigInt(999999999999999999999999999999999);
// console.log(largeNum)

// NonPrimitive
// 1. Objects
// 2. Array
// 3. Function

// 1. Function Declaration
// function addition(a, b){
//     return a + b;
// }

// console.log(addition(10, 20))

// 2. Function Expression

// const substraction = function(a, b){
//     return b - a
// }

// console.log(substraction(30, 50))

// 3. Arrow Function

// const multiplication = (a, b) => console.log(a * b);

// multiplication(10, 20)

// 4. IIFE - Immediately Invoked Function Express

// (function(){
//     console.log("Hello")
// })()

// (() => {
//   const secret = "hidden";
//   console.log(secret);
// })();

// Create a function with arrow function to divide two numbers
// Create a function declaration - to multiply three numbers

// Array - Array is used to store multiple elements in single a single variable.. []

// let random = [10, "Abdul", false, null, undefined]

let cart = ["Samsung S23", "Noise Smartwatch", "Nike Tshirt"];
// console.log(random)

// cart.push("Shoes")

// console.log(cart)

// cart.pop()
// console.log(cart)

// cart.unshift("Adapter")

// console.log(cart)

// cart.shift()
// console.log(cart)

// map, filter and reduce - Important
// let marks = [40, 33, 44, 56]

// let updateMarks = marks.map((mark) =>{
//     return mark + 10
// })

// console.log(marks)
// console.log(updateMarks)

// Filter - get elements that satisfy the condition

let marks = [10, 20, 30, 40, 50];

let passed = marks.filter(function (mark) {
  return mark >= 30;
});
console.log(passed);

// Reduce

let cartBills = [1000, 1230, 340, 320, 210];

let cartTotal = cartBills.reduce((sum, value) => sum + value, 0);

console.log(cartTotal);

// Objects - stores data in the key value pair..{}

// let student = {
//   // key : value
//   name: "Pavan Kumar",
//   age: 20,
//   rollno: 324,
//   isStudent: true,
//   identity: ["Aadhaar", "Pan card"],
//   native: {
//     village: "warangal",
//     college: "SRU",
//     year: "3rd",
//   },
// };

// console.log(student)

// ---------------------------------------------------
// Task : Portfolio Website, Operators in JS

// Condition

// let mark = 32;

// if(mark > 33){
//     console.log("you're passed")
// }else{
//     console.log("you are failed")
// }

// let score = Number(prompt("enter your score"));
// console.log(score);

// if (score > 90) {
//   console.log("you're A");
// } else if (score > 80) {
//   console.log("you're B");
// } else if (score > 70) {
//   console.log("you're C");
// } else if (score > 60) {
//   console.log("you're D");
// } else {
//   console.log("you are failed");
// }



// console.log(5 == "5") // True //value
// console.log(5 === "5") // False // type and value


// ************************************************************

// Loops : repeating block of code until a specific is condition gets false....

// for 
// for(initialisation, condition, increment/decrement){
//     //code
// }

// for(let i = 10; i > 0; i--){
//     console.log(i)
// }

// while 

// let i = 0
// while (condition) {
//   // code
//   i++
// }

// let i = 0;
// while (i < 5) {
//   console.log(i);
  
// }


// let i = 0;
// do {
//   console.log(i);
//   i++;
// } while (i < 5);
