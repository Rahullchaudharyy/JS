function TataCar (chassisNumber,modelName){
    this.chassisNumber = chassisNumber;
    this.modelName = modelName;
    this.fuelLevel = 100;
}


TataCar.prototype.status = function(){
    return `Tata ${this.modelName} #${this.chassisNumber} | Fuel: ${this.fuelLevel} `
} // adding the property in the TataCar - prototpye is object 


const Car1 = new TataCar("AS-101","Nexon")
const Car2 = new TataCar("DL-105","Altroz")
// const Car3 = new TataCar("DL-105","Altroz")

console.log(Car1.status())
console.log(Car2.status())

// thhis is not same as above 

function createAutoRikshaw(Id,Route){

    return{
        Id,
        Route,
        run(){
            return `Auto ${this.Id} Runnig on Route : ${this.Route}`
        }
    }
}



const Auto1 = createAutoRikshaw(12,"Agra -> Mathura")
const Auto2 = createAutoRikshaw(13,"Punjab -> Delhi")

// the above is doing the same that the TataCar was donig ?? Isn't it ? yes but what is the difference than using the new keyword ? 
// now understand that , Auto1 get's these 
//      //  Id,
        // Route,
        // run(){
        //     return `Auto ${this.Id} Runnig on Route : ${this.Route}`
        // }

// And Auto2 got the same 
//      //  Id,
        // Route,
        // run(){
        //     return `Auto ${this.Id} Runnig on Route : ${this.Route}`
        // }

// Each instances is getting it's own copy of method ??
// Are you getting the point here ?? Now run() reference is getting copied in the both 
// so it is memory consuming 


console.log(Auto1.run())
console.log(Auto2.run())

