// ***************STRINGS***************

//***************STRING INTERPOLATION***************
const name = "Priyanshu Kumar Mishra"
const repo_ct = 11
//console.log(name + repo_ct + " Value") old method
console.log(`Hello my name is ${name} and my repo count is ${repo_ct}`)
// cool method and ``are called backticks
// *************************************************

// ***************STRING DECLARATION & METHODS***************
console.log()
// const gameName = "GTA"
const gameName = new String("gtaer6")

console.log(gameName)
console.log(gameName.__proto__)
console.log(gameName[0])

console.log(gameName.length)
console.log(gameName.toUpperCase()) // doesn't change original string as String is primitive
console.log(gameName.charAt(2))
console.log(gameName.indexOf('t'))

const new_str = gameName.substring(0 , 4) // index 4 is excluded
console.log(new_str)

const anotherStr = gameName.slice(-6 , -1) // have -ve indexing
console.log(anotherStr)

const newStr = "  High on you   "
console.log(newStr)
console.log(newStr.trim()) //removes extra spaces
// we also have trimstart() & trimend() for specific cases

const url = "https://amir khan.com" // wait urls dont have empty spaces
console.log(url.replace(' ' , '%20'))
console.log(url.includes('amir'))
// **********************************************************