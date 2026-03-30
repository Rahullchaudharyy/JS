// const promise = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("rahulMcortex")
//         rej(new Error("Access Denied !!"))
//     }, 2000)

// })

// setTimeout(() => {

//     console.log(promise)
// }, 3000)


// promise.then((value) => {
//     console.log("Value By the THEN", value)
// }, (err) => {
//     console.log("Error :", err)
// })



// // Another way of consuption of the promise

// promise.then((DATA) => {

//     const NewData = DATA.toUpperCase()

//     return NewData
// }).then((val) => {
//     return val + ".com"
// }).then(console.log)




// const turant = Promise.resolve("turant")


// console.log(turant)

// const AllPromise = Promise.any([
//     Promise.resolve("Chai"),
//     Promise.resolve("Code"),
//     // Promise.reject("Error")
// ])


// AllPromise.then(console.log)


// const Hpromise = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("MasterJii")
//     }, 2000);
// })


// async function nice() {
//     const result = await Hpromise
//     console.log(result)
// }

// nice()



function boilWater(ms) {
    return new Promise((res, rej) => {

        console.log("Allright !! We will boil the water for you !!")

        if (typeof ms !== "number" | ms < 0) {
            rej(new Error("MS Must be in the Number & greater then 0"))
        } else {

            const myInterval =  setInterval(() => {
               
                process.stdout.write(". ")
            }, 100);

            // myInterval()


            setTimeout(() => {

                clearInterval(myInterval)
                
                res("\n Water Boild Successfully !!")
            }, ms);

        }
    })
}

boilWater("asdfas").
    then((msg) => console.log("resolve", msg))
    .catch((ERR) => console.log("reject", ERR))
