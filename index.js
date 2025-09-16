/*
    Error handling in async functions can be done by try/catch/finally methods similar with regular 
    methods. Asynchronous code is placed inside the try statement. Try statement is similar with the
    then() function in promises.
    
    If an error occurs in try statement, function jumps to the catch statement. Catch statement has an
    variable that holds the error caused to jumped in this statement. Catch part is similar with the
    promise object's catch() function with reason parameter inside the callback function.
    
    Finally, whether an error is occured or not, finally statement runs. This part is equivalent with
    the finally() function of promise.
*/

function asyncOperation(callback, time) {
    return new Promise((resolve, reject) => {
        if (!time) return reject("No timeout passed.")

        setTimeout(() => resolve(callback()), time)
    })
}

const withPromises = () => {
    asyncOperation(() => console.log("a"), 1000)
        .then(() => asyncOperation(() => console.log("b"), 1500))
        .then(() => asyncOperation(() => console.log("c"), 1000))
        .then(() => asyncOperation(() => console.log("d")))
        .then(() => asyncOperation(() => console.log("e"), 2000))
        .catch((reason) => console.log(reason))
        .finally(() => console.log("Process is done!"))
}

const withAsyncAwait = async () => {
    try {
        await asyncOperation(() => console.log("a"), 1000)
        await asyncOperation(() => console.log("b"), 1500)
        await asyncOperation(() => console.log("c"), 1000)
        await asyncOperation(() => console.log("d"))
        await asyncOperation(() => console.log("e"), 2000)
    } catch(err) {
        console.log(err) 
    } finally {
        console.log("Process is done!")
    }
}

withPromises()
withAsyncAwait()

/*
    Because of async functions are wrapped promises, they can be used similar way with promises
    as well. Partially or fully promise-like syntax is allowed in javascript.
*/

const withAsyncAwaitLikePromises = async () => {
    try {
        await asyncOperation(() => console.log("a"), 1000)
            .then(() => asyncOperation(() => console.log("b"), 1500))
            .then(() => asyncOperation(() => console.log("c"), 1000))
            .then(() => asyncOperation(() => console.log("d")))
            .then(() => asyncOperation(() => console.log("e"), 2000))
    } catch(err) {
        console.log(err) 
    } finally {
        console.log("Process is done!")
    }
}

const withAsyncAwaitFullyLikePromises = async () => {
    await asyncOperation(() => console.log("a"), 1000)
        .then(() => asyncOperation(() => console.log("b"), 1500))
        .then(() => asyncOperation(() => console.log("c"), 1000))
        .then(() => asyncOperation(() => console.log("d")))
        .then(() => asyncOperation(() => console.log("e"), 2000))
        .catch((err) => console.log(err))
        .finally(() => console.log("Process is done!"))
}

withAsyncAwaitLikePromises()
withAsyncAwaitFullyLikePromises()