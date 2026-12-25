// ****************************OBJECTS****************************
// singleton => when declared with constructor

//Object declaration

// Object.create  constructor method singleton is made

const user =  {} // declaration through literal

const sym = Symbol("1234")

const jsuser = {
    name : "Priyash",
    Roll : 120,
    [sym] : "Pass",
    "tara pyara" : "North Star",
    Age : 19,
    location : "Punjab",
    Status : "Active",
    Marks : [23 , 35 , 98 , "Not Given"]
}

// Accessing values in object sq bracket op
console.log(jsuser.Roll)
console.log(jsuser['Age'])
// console.log(jsuser.sym) invalid
// console.log(jsuser.tara pyara)  invalid cnabe accessed by sq bracket
console.log(jsuser["tara pyara"])
console.log(jsuser[sym])

// changing values of object
// jsuser.Age = 20
// Object.freeze(jsuser) // now object values cant be changed
// jsuser.Status = "offline" // wont propagate
// console.log(jsuser)

// Adding function in object 
jsuser.greetings = function(){
    console.log("Welcome Sir")
}
jsuser.greetings()

// ***************************************************************
