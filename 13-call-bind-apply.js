

function cookDish(ingredient, style) {
    return `${this.name} prepares ${ingredient} in ${style}`

}


const sharmaKitchen = { name: "Sharma Jis kitchen" }
const guptaKitchen = { name: "Gupta Jis kitchen" }


console.log(cookDish.call(sharmaKitchen, "Paneer & Spices", "Muglai"))
console.log(cookDish.call(guptaKitchen, "Paneer & Spices", "Muglai"))

// In the simple terms - To provide the context of the different object to the funciton 
// as an argument this is where we use the call method in the JS
//  Now try to analys the code - there is a function - cookDish which takes two arguments 
// cookDish(ingredient, style) , But if you see the body function you will find something like this 
//  return `${this.name} prepares ${ingredient} in ${style}`
// in this observe that this.name is nowhere defined or taking as a argument in the funciton now this is where we will use the 
// call method now simply write the above code where in the funciton we use like function.call() and in this the first arugment 
// will be the object that we want to use as context






const GuptaOrder = ["Chole Kulche", "Punjabi Dhaba"]

console.log(cookDish.apply(guptaKitchen, GuptaOrder))

// Now the call and apply are same the use of the both are same but when we have to takes an array as an input in the 
// argms than we have to usee the apply simple in call we use the Object and in the array we use apply.


function reportDelivery(location, status) {
    return `${this.name} at ${location} : ${status}`
}

const DeliveryBoy = {
    name: "Ranveer"
}


console.log(`Call :`, reportDelivery.call(DeliveryBoy, "Delhi", "Orderd"))
console.log(`Apply :`, reportDelivery.apply(DeliveryBoy, ["Mumbai", "Pick Up"]))
// console.log(`Bind :`,reportDelivery.bind(DeliveryBoy,"Haridwar","What"))



// Now bind does the same thing as the Call and apply does - but it returns the new function.

const BindRport = reportDelivery.bind(DeliveryBoy)
// 
console.log("Bind :", BindRport("Haridwar", "HandOver"))

