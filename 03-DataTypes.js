const weaponName = "Flame Sword";
console.log(typeof weaponName)
const attackPower = 34;
const attackPowerUpgrade = 64n;
console.log(typeof attackPower)

console.log(attackPowerUpgrade)

const IsLoggedIn = true;
console.log( typeof IsLoggedIn)
let BonusEffect ; // Value is Intentionally Absent

console.log(typeof BonusEffect)



const heroStats= {
    name:"RAHUL",
    level : 23,
    class:"Ranger"
}


const inventory = ["Flame","Sword","Sheild"]

console.log("inventory : ", inventory,"Type :", typeof inventory)



function NowOff (){
    return "Something"
}

console.log("Type : " , typeof NowOff)


const originalSword = {
    name:"Flame Sword",
    damage : 34,
    typeofSword : "Fire"
}

const cloneSword = originalSword;

cloneSword.damage = 39999


console.log(originalSword) // Why the orignal sword got changed ? - reference

// How to copy the object them ? 

const orignalArmor ={

    name :"Iron Plate",
    deffence : 30,
    buff:{
        fire:39
    }
}


// first way to copy  using the spread operator - this is the called the shallow copy 

const copyArmor = {...orignalArmor}

copyArmor.deffence = 483893; // The original did'nt changed
copyArmor.buff.fire = 500; // This was the nested object so when we changed in this as well the value changed kindly check in the 
// console - how we will avoid ? 


console.log("Original :",orignalArmor)



const potionOriginal = {
    name:"Health",
    effects:{
        heal : 34,
        mna:34
    }
}

// this is the called the Deep copy
const copyPotion = structuredClone(potionOriginal);


copyPotion.effects.heal = 8484848484

console.log("Original Potion :",potionOriginal) // Woohooo !! Now orignal object has not changed - 


