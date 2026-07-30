console.log(this)
// on the global level on the node env we will get one empty object 
// on the browswe level we will get object that is window object - Try to log the this in the browser


function ranveerSinghOnGlobalStage() {
    return typeof this
}

console.log(ranveerSinghOnGlobalStage()) 
// output will be the object 





function ranveerWithNoSctipt() {
    // "use strict"

    return this

}

console.log(ranveerWithNoSctipt())
// Output 
// <ref *1> Object [global] {
//   global: [Circular *1],
//   clearImmediate: [Function: clearImmediate],
//   setImmediate: [Function: setImmediate] {
//     [Symbol(nodejs.util.promisify.custom)]: [Getter]
//   },
//   clearInterval: [Function: clearInterval],
//   clearTimeout: [Function: clearTimeout],
//   setInterval: [Function: setInterval],
//   setTimeout: [Function: setTimeout] {
//     [Symbol(nodejs.util.promisify.custom)]: [Getter]
//   },
//   queueMicrotask: [Function: queueMicrotask],
//   structuredClone: [Function: structuredClone],
//   atob: [Getter/Setter],
//   btoa: [Getter/Setter],
//   performance: [Getter/Setter],
//   fetch: [Function: fetch],
//   navigator: [Getter],
//   crypto: [Getter]
// } *//


const bollywoodFilm = {
    name: "Bajirao Mastani",
    lead: "Ranveer",

    introduce() {
        return `${this.name} performs in ${this.lead}`
    }
}

bollywoodFilm.introduce()

console.log(bollywoodFilm.introduce())



const FilmDirector = {
    name: "Sanjay Leela Bansal",
    cast: ["Ranveer", "Deepika", "Priyanka"],

    AnnounceCast() {
        this.cast.forEach((cast) => {
            console.log(`${this.name} introduces ${cast}`)
        })
    }
}

FilmDirector.AnnounceCast()



const filmSet ={
    crew:"Spot Boys",
    prepareProps (){
        console.log(`Outher this.crew: ${this.crew}`)

        function arrangeChair (){
        console.log(`Inner this.crew: ${this.crew}`)
        }

        arrangeChair()

        const ArrangeLights =()=>{
            console.log(`Arrow this.crew: ${this.crew}`)
        }

        ArrangeLights()
    }

    
}


filmSet.prepareProps()

// Question is that why did we get the output of as undefined in the ragular nested function 
// Because - Nested ragular function does not have the access of this .
// 


// // de attached methhods ? 



const actor ={
    name:"Ranveer",
    bow(){
        return `${this.name} takes a bow`
    }
}

// actor.bow();


const DeAttached = actor.bow // IT IS THE Reference of the function 

console.log(DeAttached())

// undefined takes a bow , output is verry unexpected  becacuse we have deattached that fucntion but if we do the 
// actor.bow() it will provide the output as expected.


// WHAT IS De-Attached function btw ?

// In simple terms - You extract the method form any object and from it's original context or it's own object and store it in the variable 
// this is alled the De-Attaching the functions 


// 


