

const MixElixir = function (Ingridient) {
    return `Mixing Elixir with the ${Ingridient} ...`
}

// No Own this , No `argument` objects
const DistilEssance = (Ingridient) => {
    return `Mixing DistilEssance with the ${Ingridient} ...`
}



function oldBrewingLogs() {
console.log("Type :", typeof arguments)
console.log(arguments)
const argArray = Array.from(arguments) // CONVERTING THE ARRAY

console.log(argArray)
console.log("Is Array ? :",Array.isArray(arguments))
}


oldBrewingLogs("sage","NewOne")

// This 

const ArrowBrew = ()=>{

    try {
        console.log(arguments)
    } catch (error) {

        // console.log(error);
        
        console.log(error.message)
    }
}

// ArrowBrew("arg-1","arg-2")


let GlobalCount = 0;

// pure fucntion = who never touch or modify the value of the global valriable
// impure function = who modifies the value of the global variable - 

// IIFE
(function ImmidieateIvokeFunctionExpression(){
console.log("This is the IIFE")
})()





// hof 


function OneFunction (){
GlobalCount++
}

function NewlyMade (OneFunction){
    return function AddFunction () {
        // do one thing
    }
}




// Topic Learned 

// Array and Array methods like map filter - reduce
// objects and objects methods
// deleting and adding the property in the objeccts 
// Checck weather the name of the property exist in the current objects or not.

// const Keys = Object.keys(artifact)
// const Values = Object.values(artifact)
// const Entries = Object.entries(artifact)

// convert to the Objects trhought the entries
// Difference between the freeze and the seal in the objeccts
// useing the defineProperty

// Object.defineProperty(objNAME_IN_WHICH_WANT_TO_Define,"key_name",{
//     value:"SEC-099",
//     writable : false, // CAN'T be chanage 
//     enumerable:false, //  CAN'T be Looped over it
//     configurable:false // CAN'T Delete this property 
// })

// USING Object.getOwnPropertyDescriptor(secureArtifacts,"name")


// LEANTH THE DIFFERENCE BETWWEN THE arrow and normal fucntion and IIFE 
// Learn about the Higher Order Function - Impure & Pure Function


function makeFunc() {
  const name = "Mozilla";
  console.log(`Outer Function - ${this.name}`)
  function displayName() {
    console.log(`Ragular Nested  Inner function - ${this.name}`);
  }
  return displayName;
}

const myFunc = makeFunc();
myFunc();
