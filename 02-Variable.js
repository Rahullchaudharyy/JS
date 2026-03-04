var CrewCount = 23;
let HostsCount = 33;


const captainName = "Mr.Jack Sparow";
console.log("Captain Name :", captainName);



let shipSpeed = 90;
let _privateVariable = "Private Variable";
let _ = "Not used that much";

let MONGODB_URI = 'https//mongodb:asdfas.asdfja;kjfasdf/asd/fa/sd/fasdf/asdf'
let $dollerVariable = "Can be used"

// let and const both are the blocked scoped variable


const treasureChest = {
    gold: 100,
    rubies: 50,
    maps: 2,

}


// In the object when you declared it with the const , that does not mean that you will be not able to allow
//  the mutate the value of the each item , you can but you can't directly change the object  kindly see below : 

treasureChest.gold = 34 // Changeable - Property change
treasureChest = { silver: 34 }// not changeable - complete rereference / COMPLETE REFERENCE change

console.log(treasureChest)

const crewRoaster = ["Alka", "Tanishq", "Vaibhav"]

crewRoaster.push("Rahul"); // add at the end of the array

crewRoaster[0] = "Anna";

console.log(crewRoaster)

