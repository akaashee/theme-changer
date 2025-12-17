import React,{useState,useEffect} from 'react'

const Effects = () => {
    const [counter,setCounter]=useState(0)
    const [counter1,setCounter1]=useState(0)

    useEffect(()=>{
        {console.log("side effects")}
    },[counter1])
  return (
    <div>
      <div>
        <div>{counter}</div>
      <button onClick={()=>setCounter(counter+1)} type='button' className='border-2'>+</button>
      </div>
      <div>
        <div>{counter1}</div>
      <button onClick={()=>setCounter1(counter1+1)} type='button' className='border-2'>+</button>
      </div>
      
    </div>
  )
}

export default Effects
