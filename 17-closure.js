function startCompany(){
    function ca(name){
        return  `name of your company is ${name}`
    }
    return ca
}

const CA = startCompany()

console.log(CA("ForEX - Trade"))


function Eternal(guest){
    const guestName = guest;
    function zomato(){

        console.log(`Hi ${guestName} , From zomato`)
    }
    function blinkit(){

        console.log(`Hi ${guestName} , From blinkit`)
    }

    zomato()
    blinkit()
}


Eternal("Piyush Goel")
