/*
    Javascript is a single-threaded language. This means, codes are run from the top of the file to the
    bottom. Run system works in a single line. This line is called call stack.

    However, this system has some limitations. For example, if a image in a page is downloading, user
    cannot trigger an event. Because, the image code line is in progress, and user's trigger event cannot
    be processed because of image downloading is in the call stack. For solving this kind of problems,
    asynchronous programming is used.

    In asynchronous systems, more lines that can be created. This alternative lines run simultaneously
    with main line. Second line creation is triggered by asynchronous functions. When this functions is
    called in call stack, they push to the secondary line and run on this line. After their call is
    finished, result of action is pushed again to the call stack. For this reason, blockage of a code line
    in call stack is prevented and codes continue to running smoothly.
    
    For instance, setTimeout is an asynchronous method. When it is called and added to the call stack, it
    is pushed to an another line. In this line, method waits the time passed to it. While the setTimeout
    works in the second line, call stack continues to run the lines under the setTimeout function. When
    the function's time is out, its callback function is pushed again to the call stack and ran.
*/

console.log("I")
console.log("eat")
setTimeout(() => console.log("ice cream"), 500)
console.log("with a")
console.log("spoon.")

/*
    In this example, timeout methods call is run on an another line and waits 500 ms for running
    console.log() call inside of it. While it is waiting, other lines are run. After 500 ms, the call
    in setTimeout is run on callstack.
*/