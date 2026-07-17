import React from 'react'
import useCounter from './useCounter'

/* // Custom Hook is a javaScript function whose name starts with "use".
//  We can use other hooks in custom hooks as well.
// Why to use Custom Hook ?
 To remove the duplicated logic in components and we can extract the logic to custom hook.  */

 // main logic is written in useCounter and it is linked with CustomHook 

function CustomHook() {
    const [count,increment,decrement]=useCounter();
  return (
    <div>
        <h1>Learning CustomHook</h1>
        <h2>{count}</h2>
        <button onClick={increment} style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Add</button>
        <button onClick={decrement} style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Decrement</button>
    </div>
  )
}

export default CustomHook