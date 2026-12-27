// ****************************TRUTHY & FALSY*****************************
const email = "user@gmail.com"
if(email) console.log("user have email") // NON EMPTY STRING IS CONSIDERED AS TRUE
else console.log("user dont have email") 

let name = ""
if(name) console.log("user have name") // EMPTY STRING IS FALSE
else console.log("user have no name")

const arr = []
if(arr) console.log("Array found") // Empty array is true as well as non empty
else console.log("Array not found")

// FALSY Values
// false , 0 , -0 , BigInt 0n , "" , null , NaN , undefined
// Rest are truthy 
// Surprising truthy
// "0" , 'false' , " " , [] , {} , function(){} , 

// to check empty array use length
if(arr.length === 0) console.log("Empty array")

// to check empty object
const obj = {}
if(Object.keys(obj).length === 0) console.log("Empty Object")

// Nullish Coalescing Operator (??) : null , undefined
// let val1 = 5 ?? 10  assigns 5
let val1 = null ?? 10
console.log(val1) // prints 10

let val2 = undefined ?? 15 ?? 10 // assigns 15 the first value got
console.log(val2)

// Ternary Operator
// condition ? true : false;
const price = 20;
price == 20 ? console.log("coffee") : console.log("Not Coffee")


// ***********************************************************************
