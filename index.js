/*
    In this example, an ice cream shop's working principle is simulated from ordering an ice cream to
    its serve to the customer. 
*/

const stocks = {
    fruits: ["strawberry", "grapes", "banana", "apple"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
}

const order = (fruitName, callProduction) => {
    setTimeout(() => {
        console.log(`${fruitName} has been ordered!`)

        callProduction()
    }, 2000)
}

const production = () => {
    setTimeout(() => {
        console.log("production has been started!")
        setTimeout(() => {
            console.log("the fruit has been chopped!")

            setTimeout(() => {
                console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} have been added!`)

                setTimeout(() => {
                    console.log("the machine has been started!")

                    setTimeout(() => {
                        console.log(`ice cream has been placed over the ${stocks.holder[0]}!`)

                        setTimeout(() => {
                            console.log(`${stocks.toppings[0]} has been put top of the ice cream!`)

                            setTimeout(() => {
                                console.log("Ice cream has been served to the customer!")
                            }, 2000)
                        }, 3000)
                    }, 2000)
                }, 1000)
            }, 1000)
        }, 2000)
    }, 0)
}

order(stocks.fruits[0], production)

/*
    This style of code is works perfectly. However, the code readability is very low. This is named
    as callback hell. 8 nested callback functions are used for this purpose. While there are simple
    console.log's are used, more complicated functions can be used for real-life tasks. In complicated
    situations, code maintainability is becoming harder and harder. Because of that, the callback hell
    problem needed to be solved.

*/