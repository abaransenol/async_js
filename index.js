/*
    Evolution of the ice cream shop example
    
    1. Nested Callbacks
    2. Promises
    3. async/await 
*/

const stocks = {
    fruits: ["strawberry", "grapes", "banana", "apple"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
}

const isShopOpen = true

/*
    1- Nested Callbacks
*/

const orderCallbackVersion = (fruitName, callProduction) => {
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

orderCallbackVersion(stocks.fruits[0], production)





/*
    2- Promises
*/

function orderPromisesVersion(work, time) {
    return new Promise((resolve, reject) => {
        if (!isShopOpen)
            return reject(console.log("Shop is not open."))
        
        setTimeout(() => resolve(work()), time)
    })
}

orderPromisesVersion(() => console.log(`${stocks.fruits[0]} has been selected!`), 1000)

.then(() => {
    return orderPromisesVersion(() => console.log("production has been started!"), 0)
})

.then(() => {
    return orderPromisesVersion(() => console.log("the fruit has been chopped!"), 2000)}
)

.then(() => {
    return orderPromisesVersion(() => console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} have been added!`), 1000)
})

.then(() => {
    return orderPromisesVersion(() => console.log("the machine has been started!"), 1000)
})

.then(() => {
    return orderPromisesVersion(() => console.log(`ice cream has been placed over the ${stocks.holder[0]}!`), 2000)
})

.then(() => {
    return orderPromisesVersion(() => console.log(`${stocks.toppings[0]} has been put top of the ice cream!`), 3000)
})

.then(() => {
    return orderPromisesVersion(() => console.log("Ice cream has been served to the customer!"), 2000)
})

.catch(() => {
    console.log("No ice cream has been served.")
})

.finally(() => {
    console.log("Customer is left.")
})





/*
    3- async functions and await
*/

const doJob = async (callback, time) => {
    return new Promise((resolve, reject) => {
        if (!isShopOpen) return reject("shop is not open.")

        setTimeout(() => resolve(callback()), time)
    })
}

const shop = async () => {
    try {
        await doJob(() => console.log(`${stocks.fruits[0]} has been selected!`), 1000)
            .then(() => doJob(() => console.log("production has been started!"), 0))
            .then(() => doJob(() => console.log("the fruit has been chopped!"), 2000))
            .then(() => doJob(() => console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} have been added!`), 1000))
            .then(() => doJob(() => console.log("the machine has been started!"), 1000))
            .then(() => doJob(() => console.log(`ice cream has been placed over the ${stocks.holder[0]}!`), 2000))
            .then(() => doJob(() => console.log(`${stocks.toppings[0]} has been put top of the ice cream!`), 3000))
            .then(() => doJob(() => console.log("Ice cream has been served to the customer!"), 2000))
    } catch (err) {
        console.log("No ice cream has been served because", err)
    } finally {
        console.log("Customer is left.")
    }
}

shop()