const Span=(props)=>{
    return <span className="p-1 rounded text-center" style={{background:props.bg}}>{props.text} {props.emoji} </span>
}
const DivCard = () => {
  return (
    <div className="max-w-xs border-4 gap-0 flex flex-col     border-black ">
      <img className="object-cover w-full" src="./pizzas/spinaci.jpg" alt="spinaci pizza" />
      <div className=" flex flex-col gap-3 p-4">
<h2 className="text-3xl font-bold ">Ahmed Rabar</h2>
<p className=" font-medium tracking-wide">Lorem ipsum dolor sit amet, consectetur a
    dipisicing elit. Quod nulla quis praesentium impedit est reprehenderit maxime.
    dipisicing elit. Quod nulla quis praesentium impedit est reprehenderit maxime.
    </p>
    <div className=" flex flex-wrap gap-2">
        <Span emoji="❤️" text="Html+Css" bg="red"/>
        <Span emoji="🤣" text="Javascript" bg="blue"/>
        <Span emoji="🙌" text="Web Design " bg="green"/>
        <Span emoji="😂" text="Tableau" bg="orange"/>
        <Span emoji="👍" text="Sticker" bg="yellow"/>
        <Span emoji="😒" text="Laravel php" bg="brown"/>
    
        
    </div>

      </div>
    </div>
  )
}

export default DivCard
