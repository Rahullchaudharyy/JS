

function cookDish (ingredient,style){
    return `${this.name} prepares ${ingredient} in ${style}`

}

const sharmaKitchen = { name:"Sharma Jis kitchen"}
const guptaKitchen = { name:"Gupta Jis kitchen"}


console.log(cookDish.call(sharmaKitchen,"Paneer & Spices","Muglai"))
console.log(cookDish.call(guptaKitchen,"Paneer & Spices","Muglai"))




const GuptaOrder = ["Chole Kulche", "Punjabi Dhaba"]

console.log(cookDish.apply(guptaKitchen,GuptaOrder))



function reportDelivery(location,status){
    return `${this.name } at ${location} : ${status}`
}

const DeliveryBoy = {
    name:"Ranveer"
}


console.log(`Call :`,reportDelivery.call(DeliveryBoy,"Delhi","Orderd"))
console.log(`Apply :`,reportDelivery.apply(DeliveryBoy,["Mumbai","Pick Up"]))
// console.log(`Bind :`,reportDelivery.bind(DeliveryBoy,"Haridwar","What"))



const BindRport = reportDelivery.bind(DeliveryBoy,"Haridwar","What")

console.log("Bind :", BindRport())