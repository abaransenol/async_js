/*
    async/await

    async: async keyword is a keyword added to the function for making them asynchronous. This functions
    are wrapped Promises in the basics. They are defined in the same way with regular functions. In
    addition to this, await keyword can be used for this functions.
*/

async function asyncFunction() {
    console.log("a")
    console.log("b")
    new Promise((res) => {
        setTimeout(() => res(console.log("c")), 1000)
    })
    console.log("d")
    console.log("e")
}

console.log("before")
asyncFunction()
console.log("after")