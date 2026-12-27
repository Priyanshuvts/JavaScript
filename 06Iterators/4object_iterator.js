// ****************************OBJECT ITERATORS***************************
// for in loop
const obj = {
    cpp : "c++",
    js : "javascript",
    rb : "ruby"
}

for(const key in obj){
    // console.log(`${key}`) // prints key only
    console.log(`${key} is mapped to ${obj[key]}`)
}

//for in on Array
const arr = [1,2,3,4,5,3]
for(const key in arr){
    // console.log(key) prints index
    console.log(`index : ${key} => value : ${arr[key]}`)
}

// for in on map
// map is not iterable by for in bcz it does not have idx or keys

// ***********************************************************************
