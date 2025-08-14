//regular function and arrow function
//js has two type of functions: regular function and arrow function.

/*
    regular function is default way for writing a function. it starts with a function keyword, name of
    the function and parameter paranthesis. in js, code of the functions written in curly braces.
*/

function sumRegularFunction (a, b) {
    return a + b
}

/*
    arrow function is a special way for writing a function. this type of function can be assigned to a
    variable such as const, let or var. other side of the equal sign, parameter paranthesis is written.
    then, an arrow (=>) is placed and curly braces are written.
*/

const sumArrowFunction = (a, b) => {
    return a + b
}

/*
    for using arrow function, curly braces can be omitted for the single line of code. after the arrow
    sign, the code is written. This code line is returned by default after the call of arrow function.
*/

const sumArrowFunctionBracesOmitted = (a, b) => a + b

/*
    both regular and arrow functions called in the same way.
*/

console.log(sumRegularFunction(2, 2)) // 4
console.log(sumArrowFunction(2, 2))  // 4
console.log(sumArrowFunctionBracesOmitted(2, 2)) // 4