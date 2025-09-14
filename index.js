/*
    In this example, the ice cream shop application is rewrited with promises.
*/

const stocks = {
    fruits: ["strawberry", "grapes", "banana", "apple"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
}

const isShopOpen = true

function order(work, time) {
    return new Promise((resolve, reject) => {
        if (!isShopOpen)
            return reject(console.log("Shop is not open."))
        
        setTimeout(() => resolve(work()), time)
    })
}

order(() => console.log(`${stocks.fruits[0]} has been selected!`), 1000)

.then(() => {
    return order(() => console.log("production has been started!"), 0)
})

.then(() => {
    return order(() => console.log("the fruit has been chopped!"), 2000)}
)

.then(() => {
    return order(() => console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} have been added!`), 1000)
})

.then(() => {
    return order(() => console.log("the machine has been started!"), 1000)
})

.then(() => {
    return order(() => console.log(`ice cream has been placed over the ${stocks.holder[0]}!`), 2000)
})

.then(() => {
    return order(() => console.log(`${stocks.toppings[0]} has been put top of the ice cream!`), 3000)
})

.then(() => {
    return order(() => console.log("Ice cream has been served to the customer!"), 2000)
})

.catch(() => {
    console.log("No ice cream has been served.")
})

.finally(() => {
    console.log("Customer is left.")
})

/*
    Instead of creating a callback hell, resolve chaining method is selected. This code is more readable
    and maintainable compared to the previous version. Moreover, exception handling and a final code for
    both correct and incorrect situation can be implemented easier than nested callback code.
*/