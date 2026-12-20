console.log("Variables & Constants are Comming ....")
var a = 7
const b = 18
let c = '9'
d = "Prince"

a = 8 // possible
c = 13 // possible
d = "Raghu" // possible
// b = 9
// console.log(b); Error not possible

// Printing in tabular form
console.table([a , b , c , d])

// NOTE: we use let instead of var cz var had no scope i.e. local or global

// undeclared value is termed as undefined in js
let m
console.log(m)

