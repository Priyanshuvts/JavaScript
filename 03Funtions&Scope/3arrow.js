// ****************************ARROWS****************************
const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`); // without this it won't work
        // console.log(this);
    }

}

user.welcomeMessage()
user.username = "sam"
user.welcomeMessage()

console.log(this); // return empty object

// this inside function
function chai(){
    let username = "hitesh"
    console.log(this.username); // gives undefined
}

chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username);
// }



// Arrow function :  a = () => {} or a = () => ()
const pie =  () => {
    let username = "hitesh"
    console.log(this); // 
}
pie()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2 no need to return

// const addTwo = (num1, num2) => ( num1 + num2 )

const member = () => ({username: "hitesh"})
// All these declarations are correct

console.log(member())


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()

// ***************************************************************