// JavaScript is dynamically typed language
// Based on how we store and access the data its categorized into 2 category
// 1. Primitive
// 2. Non Primitive

// 1. Primitive => these are called by value
// 7 types :
// String , Number , Boolean , null , undefined , Symbol(used to make something unique) , BigInt
// Examples:
var str = "Hello"
var num = 123
var bul = true
var nl = null
var und
var id = Symbol('124')
var another_id = Symbol('124')
console.log(id === another_id) // prints false
var big_num = 5923759926535777389257n
console.log(typeof big_num) // BigInt

// 2. Non Primitive => passed by reference
// Arrays , Objects , Functions
// Examples:
console.log()
var arr = [1 ,2 , 4]
var myObj = {name : "priyanshu" , age : 20 ,}
console.log(myObj)
const myfun = function(){
    console.log("Hello World")
}
console.log(typeof arr) // Objects
console.log(typeof myObj) // Objects
console.log(typeof myfun) // function