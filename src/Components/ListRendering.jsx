import React, { useState } from 'react'

function ListRendering() {
    const data=["Mango","Banana","loop","Mao"]
    const [list,setList]=useState(data);
    const [name,setName]=useState("");
    function handleTask(){
        setList([...list,name])
        console.log(list);
    }
  return (
    <div>
        <input type="text" placeholder='Enter any thing'  value={name} onChange={(e)=>setName(e.target.value)} />
        <button onClick={handleTask}>Add Item</button>
         {
            list &&
            list.map((value,ind)=>{
                // console.log(value);
                return(
                    <p key={ind}>{value}</p>
                )
            })
        }
        
    </div>
  )
}

export default ListRendering