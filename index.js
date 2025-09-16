/*
    In this example, ice cream shop system will be rewritten with async/await structure.
*/

const stocks = {
    fruits: ["strawberry", "grapes", "banana", "apple"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
}

const isShopOpen = true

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

/*
    Because of async/await is wrapped promises, every code written in promises is can be written in
    async/await as well. Basically, async/await makes promises more readable and understandable while
    still allowing to use its functions freely. 
*/