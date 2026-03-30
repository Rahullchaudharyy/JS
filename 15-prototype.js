const PrithviRaj = {
    name:"PrithviRaj",
    generation:"grandFather",
    cookTraditionalDish(){
        return `${this.name} cooks an ancient family Recipie`
    }
}

const raj = Object.create(PrithviRaj) // { }



console.log(raj.name)


Array.prototype.mapTwo = function (){
    for (let I = 0; I < this.length; I++) {
        const element = this[I];
        let FInalVal = element*2
    }

    return FInalVal

}


console.log([5,2,3,4,5,6].mapTwo())


[[23],23,56,34,["asd",[993]]]