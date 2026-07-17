import React, { useState } from 'react'
import Memo1 from './Memo1'

// Memo is used to avoid unnecessary re-render of state

function Memo() {
  console.log("rendering memo");
    const[count,setCount]=useState(0)
    const[data,setData]=useState(100)

  return (
    <div>
        <h1> Learning  Memo</h1>
        <h1>Count :{count}</h1>
        <button onClick={()=>setCount(count+1)} style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Click Count</button>
        <button onClick={()=>setData(data+1)} style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Data</button>
        <Memo1 data={data} />

    </div>
  )
}

export default Memo