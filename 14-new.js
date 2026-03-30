function TataCar (chassisNumber,modelName){
    this.chassisNumber = chassisNumber;
    this.modelName = modelName;
    this.fuelLevel = 100;
}

TataCar.prototype.status = function(){
    return `Tata ${this.modelName} #${this.chassisNumber} | Fuel: ${this.fuelLevel} `
}

const Car1 =  TataCar("AS-101","Nexon")
const Car2 =  TataCar("DL-105","Altroz")
// const Car3 = new TataCar("DL-105","Altroz")

console.log(Car1.status())
console.log(Car2.status())