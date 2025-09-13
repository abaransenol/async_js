/*
    In javascript programming, sometimes its needed to be waited an asynchronous function's result for
    trigger an another asynchronous function.
*/

const downloadImage = (processImageCallback) => {
    let image = ""
    setTimeout(() => {
        console.log("image is downloaded!")
        image = "image"
    }, 3000)

    processImageCallback(image)
}

const processImage = (image) => {
    setTimeout(() => {
        console.log(`${image} is processed!`)
    }, 2000)
}

downloadImage(processImage)

/*
    In this example, for processing image, image needed to be downloaded properly. Downloading an image
    takes 3 seconds while processing it tooks 2 seconds. In this code, there are two separated asynchronous
    functions for purposes. However, javascript runs those functions in different lines simultaneously.
    Because of that, image process event is started and then done before image has not been downloaded
    even! 

    For solving this problem, asynchronous functions needed to be nested by each other. First, the image
    needed to be downloaded. After that, image processing needed to be done inside the download function.
*/

const downloadImageCorrect = (processImageCallback) => {
    let image = ""
    setTimeout(() => {
        console.log("image is downloaded!")
        image = "image"

        processImageCallback(image)
    }, 3000)

}

const processImageCorrect = (image) => {
    setTimeout(() => {
        console.log(`${image} is processed!`)
    }, 2000)
}

downloadImageCorrect(processImageCorrect)

/*
    While this solution is work for this example, there can be conditions for much more amount of
    nested asynchronous functions needed to be used for getting the code worked. In this situations,
    the solutions cause an another problem, callback hell.
*/