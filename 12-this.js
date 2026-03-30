console.log(this)


function ranveerSinghOnGlobalStage() {
    return typeof this
}

console.log(ranveerSinghOnGlobalStage())


function ranveerWithNoSctipt() {
    // "use strict"

    return this

}

console.log(ranveerWithNoSctipt())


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


// de attached methhods ? 



const actor ={
    name:"Ranveer",
    bow(){
        return `${this.name} takes a bow`
    }
}

// actor.bow();


const DeAttached = actor.bow

console.log(DeAttached())


