/*
    async/await

    async functions are run similarly with regular functions. Their operations are run line by line 
    synchronously until an asynchronous operation has come. If there is an asychronous process comes,
    it is pushed to an another line and the call stack runs the next operations line by line. After its
    resolve, its added back to the call stack and run. This process is same with regular functions.
    However, await keyword changes this process.
    
    await: await keyword can be used in async functions or the top level of the js file. It is written
    before the async function call. This function allows asynchronous functions run in sychronous way. 
    In the normal way, all async functions run their single lines independent from each other. However 
    in some cases, an async function requires an another async function's result. For handling this
    situation, await keyword is used for waiting an operation's completion in its running line.
*/

async function asyncFunctionWithAwait() {
    console.log("a")
    console.log("b")
    await new Promise((res) => {
        setTimeout(() => res(console.log("c")), 1000)
    })
    console.log("d")
    console.log("e")
}

console.log("before")
asyncFunctionWithAwait()
console.log("after")

/*
    In this example, function is running similar way with regular function. However, after function is
    encountered with asynchronous operation and await keyword, the whole function is popped from call
    stack and the next statement under the function is run. After the operation with await is finished,
    program pushed again to the callstack and run synchronously unless there is an another asynchronous
    call.
*/