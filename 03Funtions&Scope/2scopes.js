// ****************************SCOPE****************************
if(true){
    let a = 10;
    const b = 20;
    var c = 30;
}
// console.log(a) let and const are locally declared
// console.log(b)
console.log(c)  // var is global which can cause issues hence we dont use var much

// Nested Scope 
function one(){
    let user = "Priyanshu"
    function two(){
        let char = 'J'
        console.log(user)
    }
    // console.log(char) Error char is not in one's scope
    two()
}

one()

if(true){
    const user = "Rahul"
    if(user === "Rahul") {
        let website = "Genuine"
        console.log(user)
    }
    // console.log(website) Error again same reason
}

// console.log(user) Error again same reason

// Interesting Thing

console.log(addone(5)) // it can be accesed first then defined

function addone(num){
    return num + 1
}

// console.log(addtwo(6)) Error addtwo is not yet declared
const addtwo = function(num){
    return num + 2
}

// ***************************************************************
