// >, >= , == , < , <= , ===
// here we'll only see comparison on diff data-type

console.log()
console.log("2" > 1) // true
console.log(1 < "02") // true

// tricky null
console.log()
console.log(null > 0) // false
console.log(null == 0) // false
console.log(null >= 0) // true
// cz == and > < >=  <= works diff
// comparison converts null to number and treats it as number
// equality check does not do so 

// comparison on undefined
console.log()
console.log(undefined == 0) // false
console.log(undefined > 0) // false
console.log(undefined >= 0) // false
// bach gaye all of these gives false only

// strict check === cheks data type as well as value
console.log()
console.log(2 === '2') //false
console.log(2 == '2') // true
