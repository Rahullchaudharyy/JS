const  artifact = {
    name:"Obsidian Crown",
    era:"Anciet",
    value:50000,
    material:"volcanic Glass"
}



const Keys = Object.keys(artifact) 
const Values = Object.values(artifact)
const Entries = Object.entries(artifact)
console.log("KEYS:",Keys, "Type of Keys" , typeof Keys)
console.log(Values) 
console.log(Entries) 



// for of loop - - - - - - - - - - - - - 

for ( const [key,value] of Object.entries(artifact) ) {
    console.log(`key ${key}:Value ${value}`)
}



const PriceList = [
    ["Obsidian Crown",5000],
    ["Ruby Pandant",30000],
    ["Iron Sheild",6000],
]


const ConvertedObj = Object.fromEntries(PriceList)

console.log("OBJ::",ConvertedObj)




/// Freeze so that nothing can be modified in this OBJ : - 

const DummyData = {

    NameOfSubstance : "Arsenic",
    test:"Limit Test",
    subject :"Pharmaceutical Chemistry",
    testApproved : true
}

// freeze totally , freeze the value means you can't even change the values of the keys and
//  also you can't event delete the property and create the new property

Object.freeze(DummyData)

console.log("Before Modification :",DummyData)


DummyData.NameOfSubstance = "Chlorides"
delete 
console.log("After Modification :",DummyData)


// one more method is there that is called the seal

Object.seal(DummyData)

// What is the differencce between the seal and the freeze - that is very simple means - you don't want to change the 
// structure of the object but you can change the values of the keys that are present in the objects

DummyData.subject = "P Chemistry " /* allowed */

delete DummyData.subject   /*not allowed */
DummyData.NewKeyadded /*not allowed */


const secureArtifacts = {name:"Ruby Pandant"}

Object.defineProperty(secureArtifacts,"catalogId",{
    value:"SEC-099",
    writable : false, // CAN'T be chanage
    enumerable:false, //  CAN'T be Looped over it
    configurable:false // CAN'T Delete or add 
})

const Desc = Object.getOwnPropertyDescriptor(secureArtifacts,"name")// check the detailed description of the Object

console.log(Desc)
// const DeemonSlyers = {}
// Object.defineProperties(DeemonSlyers,["HashiraID","HashiraTraningTime"],{
    
// })

console.log(secureArtifacts.catalogId)



// 

// for loop - Nomral lop 

// while = while the condition is true - please carry on
// do while = run at least one no matter the condittion is true or false
// for...in - objects ke lye use kerna jyagda - array per kam use kro
// for of - array per bhi chal jayega - string per bhi or objects perbhi hn
// 