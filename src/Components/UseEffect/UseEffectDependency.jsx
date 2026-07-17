import React from 'react'
import { useState,useEffect } from 'react'

function UseEffectDependency() {

    const[count,setCount]=useState(0);
    
    useEffect( ()=>{
        if(count>=1){
            document.title=`Chats(${count})`
        } else{
            document.title=`Chats`
        }
    },[count]);


  return (
    <div>
       <h2>Learning UseEffectDependency , see TITLE</h2> 
        <h1>{count}</h1>
       <button onClick={()=>setCount(count+1)}>Click</button>


    </div>
  )
}

export default UseEffectDependency