// ****************ARRAYS****************

const marvel = ['Thor' , 'Iron Man' , 'SpiderMan']
const dc = ['SuperMan' , 'Flash' , 'BatMan']
// marvel.push(dc) // pushes the whole dc array as an element
// console.log(marvel)

// Fix
const combined = marvel.concat(dc) // pushes elements of dc differently
console.log(combined)

// Another alternative
const new_total = [...marvel , ...dc] // works on more than one array
console.log(new_total)

//Flattening an array 
console.log()
const newArr = [1, 2, 3, [4,5,6], 7,[8,9,3,[4,5]]]
const flat_arr = newArr.flat(Infinity)
console.log(flat_arr)

// More Array methods => Converting to Array
console.log(Array.isArray("Priyanshu"))
console.log(Array.from("Priyanshu"))
console.log(Array.from({name : "Priyanshu"})) // specify which one to convert i.e keys or value

let n1 = 100 
let n2 = 200
let n3 = 300
console.log(Array.of(n1 , n2 , n3))
