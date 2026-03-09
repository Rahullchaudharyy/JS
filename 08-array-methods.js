const orders = [
  {
    dishName: "Paneer Butter Masala",
    spicy: false,
    price: 250,
    qty: 2
  },
  {
    dishName: "Chicken Biryani",
    spicy: true,
    price: 300,
    qty: 1
  },
  {
    dishName: "Green Chilli Noodles",
    spicy: true,
    price: 180,
    qty: 3
  }
];


// callback 
const myData = orders.forEach((Element,Index)=>{
    console.log(`${Index+1} : ${Element.qty}x2 ${Element.dishName} `)
})

// ForEach nothing returns you will find the value of it as undefined: 
console.log(myData)

// map  - this always return as an array

const MyOrders = orders.map(Order => `${Order.dishName} : $${Order.price*Order.qty}`)

console.log(MyOrders)



// filter - always provide a conditon -

const spicyOrders = orders.filter(order => order.spicy)

console.log(spicyOrders)


// reduce  array.reduce(fn,InitialValue)



const totalRevenue = orders.reduce((sum,order)=>{

 return sum + (order.qty * order.price)

},0)

console.log(totalRevenue)

// HERE The sum that is the 1st parameter - that is the initian value that is set to the 0 in this reducce
// and the order is the ordanary element that often found in the different methods.

const Fn = orders.reduce(()=>{},0)

// ek array per ek reduce lagaya 
// reduce kya kya parameter leta Hai ? - 
//     1. Ek fucntion leta hai call back
//     2. Initial Value leta hai
//  CALLBACK Me jo function hai na , vo 2 cheeje leta ha  as a parameter 
//     1. accumalator = iski value vo hai jo ki intial Value hai 
//     2. current = YE Hai value ki jab ye go trhough kregar itrate krega array per ye ek 
//  Initial vlaue kuch bhi ho sakte hai
  
const grouped = orders.reduce((acc,current)=>{
  const category = current.spicy ? "spicy" :"mild";

  acc[category].push(current.dishName)

  return acc

}, {spicy : [], mild:[]})


const TicketNumbers = [100,34,54,23,1]

const ShortedNumbers = [...TicketNumbers].sort((a,b)=> b-a)

console.log("Modified Numbers with the sort function",ShortedNumbers)
console.log("Original Arrays: ",TicketNumbers)


// forEach ke bare me ek cheej jo ki pta honi chahiye : - 
// there is now way to break or stop to the forEach loop. 




const KitchenOrders = [
  {
    dishName: "Paneer Butter Masala",
    spicy: false,
    price: 250,
    qty: 2
  },
  {
    dishName: "Chicken Biryani",
    spicy: true,
    price: 300,
    qty: 1
  },
  {
    dishName: "Green Chilli Noodles",
    spicy: false,
    price: 180,
    qty: 3
  },
  {
    dishName: "Samosa",
    spicy: false,
    price: 80,
    qty: 4
  }
];


const MildDeish = KitchenOrders.filter((order)=> !order.spicy).map(order=>({
  Dish:order.dishName,
  Price_Of_Dish : `$ ${order.price * order.qty}`
})).toSorted()

console.log("Mild Dishesh :",MildDeish)

