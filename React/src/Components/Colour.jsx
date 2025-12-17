import React,{useState} from 'react'

const Colour = () => {
    const [colour,setColour]=useState("green")
    const [count,setCount]=useState (0)
    const changeColour=()=>{
        setColour("red")
    }
    const increment=()=>{
        setCount(count +1)
    }
    const decrement=()=>{
        if(count<=0){
            setCount(count=0)
        }
        setCount(count -1)
        
    }

  return (
    <div>
       <h1>my favorite colour is  {colour}</h1>
     <button onClick={changeColour}>change colour</button>
     <h2>counter {count}</h2>
     <button onClick={increment} style={{backgroundColor:"green"}}>+</button>
     <button onClick={decrement} style={{backgroundColor:"red"}}>-</button>
    </div>
  )
}

export default Colour
