import React, { useCallback, useState } from 'react'
import ChildA from './ChildA';

// Usecallback is also used to enhance the performence of application

function UseCallBack() {
    const [add,setAdd]=useState(0);
    const [count,setCount]=useState(0);
    // const learning= ()=>{
    //     // some operation will happen     // yaha pe memo use hune k bd v re-rendering hu raha h jb prop pass krahe h to isileye hmlog usecallback krte 
    // }
    const learning =useCallback( ()=>{
        // some operation will happen
    },[count] )
  return (
    <div>
        <h1>Learning UseCallBack</h1>
        <h1>Add:{add}</h1>
        <button onClick={ ()=>setAdd(add+1) }>Addition</button>
        <h1>Count : {count}</h1>
        <button onClick={()=> setCount(count+2)}>Count</button>
        <ChildA learning={learning}></ChildA>
    </div>
  )
}

export default UseCallBack