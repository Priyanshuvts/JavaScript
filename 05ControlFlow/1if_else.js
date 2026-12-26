// ****************************CONTROL FLOW****************************

//if
const isUserLoggedIn = true
if(3 != 2){
    console.log("2 is not equal to 3")
}

// if(2 == '2'){ // it will return true bcz == doesn't checks for data type
//     console.log("2 is equal to '2' ")
// }
// to check data types too we use ===
if(2 === '2') { // === returns false
    console.log("2 is equal to '2'")
}

//working with conditions
// < , > , <= , >= , == , != , === , !==

let temp = 42
if(temp < 50 ) {
    console.log("high temperature")
}
else{
    console.log("low temperature")
}

const balance = 1000
if(balance > 200) console.log("Rich")
// else console.log("Poor") , console.log("Gareeb") immature code never use this comma
// Rather use curly braces

// esle if
const price = 2000
if(price < 1000) console.log("Basic")
else if(price < 5000) console.log("Moderate")
else console.log("Luxurious")

// Applications
const userLoggedIn = true
const debitCard = true
const emailGiven = true
const Google_acc = true
if(userLoggedIn && debitCard) console.log("can Purchase")
else console.log("Gareeb")

if(emailGiven || Google_acc) console.log("Can Login")



// ********************************************************************
