

const CodeName = "Shadow Fox";
const BackupName = String("Night Owl")

const TemplateName = `Agent ${CodeName}`; // String Interpulation | Tempalte Literal
let intercepted = "HELLO"
intercepted[0] = "J"

console.log(intercepted) // WILL Return the HELLO not JELLO - This is called the silent 
// failure in the Javascript.





const secret_Code = "OMEGA-034";
console.log(secret_Code.length)
console.log(secret_Code.charAt(91))
console.log(secret_Code[99])
console.log(secret_Code.at(99))


const rawTransMission = "The EaAGLe NaMe";
console.log(rawTransMission.toLowerCase())

const message = "Hi I am rahul"

console.log(message.slice(0,3))

console.log("SOS".split(""))

const missionNumber = "34";
console.log(missionNumber.padStart(10,"X"))

// Strings are immutbale
// 


const GenralStore = {name:"Kirana",goods:2}

console.log(GenralStore)