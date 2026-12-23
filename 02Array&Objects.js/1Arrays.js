// ****************ARRAY****************
// 1. Arrays copies are shallow i.e. alias is made
let arr = [2, 4, 6, 9, 3, 5, "Rahul"]
console.log(arr[6])

const newArr = new Array(3 , 4, 9 , 0)
console.log(newArr.length)

// Array Methods
arr.push(7) // adds element to last
arr.pop() // removes last element

arr.unshift(8) // adds element at first
arr.shift() // removes first element
console.log(arr)

console.log(arr.includes(9)) // true

let s = arr.join() // converts arr to string comma separated
console.log(typeof s)

// SLICE & SPLICE
console.log()
console.log("A " , arr)
const myA = arr.slice(1 , 3)
console.log(myA)
console.log("B " , arr)

console.log()
const myB = arr.splice(2 , 5) // includes 5th idx and alters original array
console.log(myB)
console.log("C " , arr)
// *************************************
