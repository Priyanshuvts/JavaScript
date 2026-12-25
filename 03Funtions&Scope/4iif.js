// ****************************IMMEDIATELY INVOKED FUNCTIONS****************************
// IIFs are use to avoid Global noise 
// declared as ()()

(function chai(user) {
    console.log("Priyanshu's here")
})("Priyanshu"); // named iif

(() => {
    console.log("Priyanshu is in Arrow fun")
})() // unnamed iif
// dont forgest semicolon whenever writing 2 iif together


// ***************************************************************
