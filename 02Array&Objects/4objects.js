// ****************************OBJECTS****************************
// const obj = new Object() singleton Object
const obj = {}
obj.ID = "123ABV"
obj.mausam = "Sunny"
obj.IsActive = false
console.log(obj)


// Nested Objects
const User = {
    email : "user@gmail.com",
    name : {
        firstName : {
            his : "Priyanshu",
            fathers: "Ranjit"
        }
    }
}
console.log(User.name?.firstName.his) // ? checks if the obj exists or not

// Merging Objects
const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 }
// const obj3 = Object.assign({}, obj1, obj2, obj4)

const obj3 = {...obj1, ...obj2}
console.log(obj3);

// Array of OBJECTS
const ObjArr = [
    {
        name : "Priyanshu",
        class : 12
    },
    {
        name : "vijay",
        class : 1
    },
    {
        name : "rehan",
        class : 2
    }
]
console.log(ObjArr[1].name)

// creating Array of Keys and Values of Objects
console.log(obj)
console.log(Object.keys(obj))
console.log(Object.values(obj))
console.log(Object.entries(obj)) // less used makes n X 2 array where 0th el is key and 1st is values

// Destructuring of Objects
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor

const {courseInstructor: instructor} = course

// console.log(courseInstructor);
console.log(instructor);

// JSON is object without name
// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }
// Generally looks like this but can also be array of objects

// ***************************************************************
