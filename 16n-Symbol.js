const adhaar_of_mayur = Symbol("adhaar")
const adhaar_of_piyush = Symbol("adhaar")

console.log(typeof adhaar_of_mayur)
console.log(adhaar_of_mayur === adhaar_of_piyush);
console.log(adhaar_of_mayur.toString())
console.log(adhaar_of_piyush.description)


const BioMetricHash = Symbol("BiometricHash")
const bloodGroup = Symbol("bloodGroup")


const citiZenRecords = {
    name:"Ved Pandey",
    age: 34,
    [BioMetricHash]:"dsjkdfjej4jklrjk4",
    [bloodGroup] : "0+"
}


console.log(Object.keys(citiZenRecords))
console.log(Object.getOwnPropertySymbols(citiZenRecords))
