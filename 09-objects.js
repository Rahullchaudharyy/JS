const hero = {
    name : "Luna the Brave",
    class:"Mage",
    level: 12,
    health: 85,
    mana:139,
    isAlive: true
}

console.log(hero);



// Two ways to acces the data of the objects : - 

// first is using the . (Dot method)

const HeroName = hero.name;
const HeroLevel = hero.level;

// second is using the name of the key like the follwing : - 

hero["class"]


// How to add the property in the Objects ? 

hero.NewKey = "New Key 11"
// How to Delete the property in the Objects ? 

delete hero.NewKey


console.log(hero);


const ranger = {
    name:"lakshay",
    agility : 23,
    stealth : undefined
}


// Checck weather the name of the property exist in the current objects or not. - It will give us the boolean value



console.log("name" in ranger)
console.log("toString" in ranger)

console.log(ranger.hasOwnProperty("toString"))