
import { useState } from 'react'



function App() {
  const [theme,setTheme]=useState(true)
  return (
    <div className=''>
      <div className={`w-full h-screen text-center   ${theme ? 'bg-white text-black' : 'bg-black text-white'}`}>
      <button onClick={() => setTheme(!theme)} className='border m-2'>change colour</button>
    </div>
    </div>
  )
}

export default App
