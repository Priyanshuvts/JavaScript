// ****************************TRUTHY & FALSY*****************************
// for each
const coding = ["js", "ruby", "java", "python", "cpp"]
// coding.forEach(function (item) {
//     console.log(item)
// })

// coding.forEach((item) => {
//     console.log(item)
// })



// function printMe(item){
//     console.log(item)
// }
// coding.forEach(printMe)



coding.forEach((item , idx , arr) => {
    console.log(item , idx)
})


//Array of Objects
console.log()
const myCoding = [
    {
        lang : "javascript",
        name : "js"
    },
    {
        lang : "c++",
        name : "cpp"
    },
    {
        lang : "mysql",
        name : "sql"
    },
    {
        lang : "python",
        name : "py"
    },
    {
        lang : "rust",
        name : "r"
    }
]

myCoding.forEach((item) => {
    console.log(item.lang)
})

// ***********************************************************************