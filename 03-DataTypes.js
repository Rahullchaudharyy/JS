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



const uniequeRuneId = Symbol("rune_of_fire") ;
console.log("SYM --",uniequeRuneId.toString(), "TYPE -- ", typeof uniequeRuneId)


function NowOff (){
    return "Something"
}

console.log("Type : " , typeof NowOff)
// Objects are starting from here --

let originalHP = 100;
let cloneHP = originalHP;


cloneHP = 40;
console.log("Original HP : ",originalHP)
console.log("Clone HP : ",cloneHP)

const originalSword = {
    name:"Flame Sword",
    damage : 34,
    typeofSword : "Fire"
}


const cloneSword = originalSword;

cloneSword.damage = 100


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

const copyArmor = {...orignalArmor} // nested object me kaam nahi krega , mtlb ki ab jo bhi changes honge - those changes will be in the copied object but if we try on the nested object it will change the original object as well

copyArmor.deffence = 483893; // The original did'nt changed
copyArmor.buff.fire = 500; // This was the nested object so when we changed in this as well the value changed kindly check in the 
// console - how we will avoid ? 


console.log("Original Armor :",orignalArmor)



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





// Deep copy - When we try to copy the object form the Deep nested object that is known as the Deep copy 
// Shallow Copy - When we try to copy the object form the Top level only not the nested object ONLY At the first level.

