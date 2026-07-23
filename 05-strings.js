

const CodeName = "Shadow Fox";
const BackupName = String("Night Owl")
console.log(BackupName)
const TemplateName = `Agent ${CodeName}`; // String Interpulation | Tempalte Literal
let intercepted = "HELLO"
intercepted[1] = "J"

console.log(intercepted) // WILL Return the HELLO not JELLO - This is called the silent 
// failure in the Javascript.





const secret_Code = "OMEGA-034";
console.log(secret_Code.length)
console.log(secret_Code.charAt(91)) // Empty string if IT Exceeds the index - 
console.log(secret_Code[99])
console.log(secret_Code.at(99)) // IT Supports negative indexing. - undefined if IT Exceeds the index - 


const rawTransMission = "The EAGLe NaMe";
console.log(rawTransMission.toLowerCase())

const message = "Hi I am rahul"

console.log(message.slice(1,2)) // 

console.log("first", message)
console.log("SOS".split(""))

const missionNumber = "34";
console.log(missionNumber.padStart(22,"X"))

// Strings are immutbale
// 


const GenralStore = {name:"Kirana",goods:2}

console.log(GenralStore)