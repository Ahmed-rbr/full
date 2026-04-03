
const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

const Pizza=(props)=>{   

   return(<li className={`pizza ${props.soldOut?"sold-out":""}`}>
   <img src={props.image} alt={props.name} />
   <div>
    <h3>{props.name}</h3>
   <p>{props.ingredients}</p>
<span>{props.soldOut ? "Sold Out" : props.price}</span>   
</div>
   </li> )

}

const Header = () => {
  return (
    <header  className='header'>
    <h1>
      Fast React  Pizza Co.
    </h1></header>
  )
}
const pizzaLength=pizzaData.length
const Menu = () => {
  return (
    <main className='menu'>
            <h2>Our Menu </h2>

      {pizzaLength>0 ?(<> <p>Lorem ipsum dolor sit amet, consectetur 
  .facere ratione in fugit adipisci totam vitae voluptate tempore?</p><ul className='pizzas'>
        {pizzaData.map((pizza)=><Pizza key={pizza.name} name={pizza.name}  ingredients={pizza.ingredients}
         image={pizza.photoName} soldOut={pizza.soldOut}  price={pizza.price} />)}
</ul></>):<p>Coming Soon....</p>
}
       
    </main>
  )
}
const OpenStatus=({currentTime})=>{
  return <div className="order">
  <p>
     {currentTime}, We are Currently Open
      </p>

  <button className="btn">Order</button>
  </div>}

const Footer = () => {
  const hour=new Date().getHours()
  const openHour=9
  const currentTime =new Date().toLocaleTimeString()
  const closeHour=22
  const isOpen=hour>=openHour&& hour<=closeHour

  return (
    <footer className='footer'>
     {isOpen ?<OpenStatus currentTime={currentTime}/>
       :<p> {currentTime},We are Currently Close</p> } 
    </footer>
  )
}



const App = () => {
  return <div className='container'>
  <Header/>
  <Menu/>
  <Footer/>
  </div>
}

export default App
