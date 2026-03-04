const Clue1 = "Muddy Footprint";
const Clue2 = "Broken Glass on table";


console.log("Clue Found :", Clue1);
console.log("Clue Found :", Clue2);

const suspectName = "Rahul ";
const suspectAge = 20;

console.log("Suspect :", suspectName, "| Age : ", suspectAge);


console.warn("Warning : Fingerpting Detected ⚠️");
console.error("Data Erased !")

const evidenceLog = [
    {id:1,location:"Window Sill",item:"Myddy footprint"},
    {id:2,location:"Window Sill",item:"Myddy footprint"},
    {id:3,location:"Window Sill",item:"Myddy footprint"},
];

console.table(evidenceLog);

console.group("group Starts")

console.log("Logged In - 1")
console.log("Logged In - 2")
console.log("Logged In - 3")
console.log("Logged In - 4  ")

console.groupEnd()


console.time()

let DNA_MATCHES = 0;

for (let i = 0; i < 1_00_00; i++) {
    DNA_MATCHES++
    
}

console.timeEnd()