let score = 33
let num = "33"

console.log(typeof(score)) 
// typeof can also be written without paranthesis
console.log(typeof num) // string

let num_in_number = Number (num)
console.log(typeof num_in_number) // number
// there's one problem here it also converts those variables into no.
// which are not actually no. for ex.

let str = "33abc"
let s = Number(str)
console.log(typeof s)
console.log(s) // will print NaN => not a number

// converting null to number
let nll = null
let n = Number(nll)
console.log(typeof n)
console.log(n) // will print 0

// converting undefined variables
let und
let u = Number(und)
console.log(typeof u)
console.log(u) // will print NaN

// converting bool data type 
let bol = true
let b = Number(bol)
console.log(typeof b)
console.log(b) // will print 1 for true and 0 for false
 
// converting no. to Boolean
let loginStatus = 1
let boolStatus = Boolean(loginStatus)
console.log(boolStatus) // will be true for every no. except 0 or null or empty string

// converting no. to string
let group = 4;
let grp_str = String(group)
console.log(typeof grp_str) // string


// Summary
// "33" => 33
// "33abc" => NaN
// 0 , null , "" => false
