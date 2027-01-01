import React, { useEffect, useState } from 'react'

export default function Counter() {
    const [counter,setCounter] = useState(0)
    
  return (
    <div>
      <h1>Ex 1 : Build a Counter with increment, decrement, reset, and custom step input</h1>
      <p>Counter {counter}</p>
      <button onClick={()=>setCounter(counter + 1)}>increment</button>
      <button onClick={() => setCounter(counter - 1)}>decrement</button>
      <button onClick={()=> setCounter(0)}>Reset</button>
      <input type='number' onChange={(e)=> setCounter(Number(e.target.value))} ></input>
    </div>
  )
}
