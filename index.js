/*
    Callback function is a function that passed to an another function as an argument. We can connect
    functions by this method.
*/

function regularCallbackFunction() {
    console.log("This is regular callback function.")
}

const arrowCallbackFunction = () => console.log("This is arrow callback function.")

function mainFunction(callback) {
    console.log("This is main function. Now, the callback function is calling...")
    callback()
    console.log("Callback function is called!")
}

mainFunction(regularCallbackFunction)
console.log("-----")
mainFunction(arrowCallbackFunction)

/*
    In this example, mainFunction function accepts expects a function as an argument. Then, expected
    function is called inside the function. Both regular and arrow functions can be passed to it as
    a callback function.
*/
