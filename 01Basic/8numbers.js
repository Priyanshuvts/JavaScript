// ***************NUMBERS***************
const score = 400
console.log(score)

const bal = new Number(100)
console.log(bal)

console.log(bal.toString().length)
console.log(bal.toFixed(2))
// *************************************

// ****************MATHS****************
console.log(Math.abs(-4)) // +ve

console.log(Math.round(8.9)) // 9
console.log(Math.ceil(8.1)) // 9
console.log(Math.floor(7.8)) // 7

console.log(Math.min(3,8,12,0)) //3
console.log(Math.max(5 , 8 , 12, 9)) //12

console.log(Math.random()) // decimal value
console.log(Math.random() * 10)

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1) + min))
// *************************************