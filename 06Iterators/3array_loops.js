// ****************************ARRAY LOOPS*****************************
// for of
const arr = [1, 2, 3, 4, 5, 8]

for (const num of arr){
    console.log(num)
}

const str = "Hello Ji"
for (const char of str){
    console.log(`chars are : ${char}`)
}

// Maps
const map = new Map()
map.set('ind' , 'Kerala')
map.set('Usa' , 'New york')

console.log(map)

for(const [key , value] of map){
    console.log(key , ":" , value)
}

// Objects
const obj = {
    name : "Priyanshu",
    roll : 120,
    live_in_india : true
}

// for(const [key , value] of obj){
//     console.log(key , ":" , value);
// } // objects are not iterable by for of


// ********************************************************************
