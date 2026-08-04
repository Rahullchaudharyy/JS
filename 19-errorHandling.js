function bootNavigation (MapLoaded){
    try {
        
        console.log(`Is Navigation loaded: ${MapLoaded}`)
        if (!MapLoaded) {
            throw new Error("Map is not loaded !!");
            
        }

        return"NAV_OK!"
    } catch (error) {
        console.log(error)

        console.log("Navigation Failed :",error.message)
    } finally {
console.log("Navigation Completed sequenacely !!")
    }
}


const status1 = bootNavigation(false)
console.log(`Result : ${status1}`)