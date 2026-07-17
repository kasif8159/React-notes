import React from 'react'
import useCounter from './useCounter'

function CustomHook1() {
    const [count,increment,decrement]=useCounter(10);
  return (
    <div>
         <h2>{count}</h2>
        <button onClick={increment} style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Plus</button>
        <button onClick={decrement} style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Minus</button>
    </div>
  )
}

export default CustomHook1