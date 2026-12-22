let val = 34
let neg_val = -val
console.log(val , neg_val)

// Aritmetic and others
console.log(2+2)
console.log(2 * 3)
console.log(4 - 3)
console.log(8 / 5)
console.log(2 ** 3) // power
console.log(3 % 2) // modulo

// catenation of string
let s1 = "it's me "
let s2 = "Priyanshu"
console.log(s1 + s2)

// Tricky conversions 
console.log("1" + "3") // string 13
console.log("1" + 3) // string 13
console.log(1 + "3") // string 13
console.log("1" + 3 + 3) // 133
console.log(1 + 3 + "3") // 43

console.log(true) // prints true
console.log(+true) // ganda code it prints 1
console.log(+"") // prints 0

// assignment technique
let num1 , num2 , num3
num1 = num2 = num3 = 2 + 2 // possible
console.log(num1 , num2 , num3)

// preincriment and postincrement
let gameCt = 100
gameCt ++
console.log(gameCt) // 101
++ gameCt
console.log(gameCt) // 102

    // then whats the diff ?
let a = 3
let b = ++ a // b = 4
let x = 3
let y = x ++  // y = 3


