/*
    setTimeout Function
    setTimeout function is a function that makes a job done after a time interval. It takes two parameters.
    First parameter is a function. This function is called and ran when the time needed to be waited is out.
    Second parameter is a int value. This is the time to wait. Its unit is millisecons (ms).
*/

setTimeout(() => console.log("Time is out."), 3000)

/*
    In this example, JS engine waited 3000 ms (3 seconds) for running the callback function.
*/