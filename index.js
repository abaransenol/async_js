/*
    For avoiding callback hell and writing code in a more organized way, promises can be used.

    Promise is an object for holding unfinished data's place. With promises and their structure,
    managing asynchronous data's creating process is becoming more easier.

    Promises have 3 steps for handling data: pending, resolving and rejecting.

    Pending: This is a process for waiting complitation of data from the source. In pending time period,
    code inside promise work asynchronously and does not block codes in the call stack.

    Resolving: This is the handling step where data fulfilled its place correctly.
    Rejecting: This is the handling step where there is a problem for fetching data properly.

    A promise object created by Promise class with new keyword. Promise class expects a callback function
    for executing. This callback function takes two parameter inside of it. The first parameter is a
    callback function, resolve. The second parameter is an another callback function, reject.

    resolve(): resolve function expects a value in it. This value is the expected data in asynchronous
    call. After data fetching is finished properly, resolve function is executed and data become available
    to use. For using and processing that finished data, a method inside the promise object can be used,
    then method.
    
    then(): then method is used for handling the completed data. In some situations, obtained data can be
    used another asynchronous operations. This operations can also be used with promises. Connecting and
    chaining more than one promises is called resolve chain.
    
    reject(): reject function also expects a value in it. This time, value is called reason. reject
    function is used for unexpected errors on asynchonous operations. This error or cause of rejection
    can be passed to the reject function. After this call, if there is an resolve chain, it breaks down.
    For handling the error or reason of rejection, one other promise method can be used, catch method.

    catch(): catch method can be used for handling rejection process on promises. the cause or error is
    passed to it as parameter and can be used inside the function.

    finally(): After resolve or rejection of the promise, finally method can be used. This is a promise
    method as well. It is used for finishing the promise. This method is executed both resolve and reject
    process.

    For attaching then, catch and finally methods to the promise, those three functions return promises.
*/

function downloadData() {
    console.log("Data is downloaded!")
    return "data"
}

function processData(data) {
    console.log("Data is processed!")
    return `processed ${data}`
}

function handleData(dataHandler, time) {
    return new Promise((resolve, reject) => {
        if (!dataHandler) return reject("No data handler method.")

        setTimeout(() => {
            resolve(dataHandler())
        }, time)
    })
}

handleData(downloadData, 1000)

.then((preprocessedData) => {
    return handleData(() => processData(preprocessedData), 2000)
})

.then((processedData) => {
    return handleData(() => console.log("Data is processed, it is", processedData), 500)
})

.catch((reason) => {
    console.log(reason)
})

.finally(() => {
    console.log("Operation is ended.")
})

/*
    In this example, data downloading and processing operations are connected via promise objects. There
    are 3 functions in promise chain attached with then methods, a catch method for exceptions and a
    finally method for a final process. 
*/