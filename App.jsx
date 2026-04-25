import React from 'react'
import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>{setCount(count+1)}}>Increase count</button>
    
    </>
  )
}


export default App
