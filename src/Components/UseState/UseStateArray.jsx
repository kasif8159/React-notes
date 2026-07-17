import React, { useState } from 'react'

function UseStateArray() {
//   const data  = [
//     {
//         id : 1,
//         name : "atif",
//         age : 24,
//     },
//     {
//         id : 2,
//         name : "asif",
//         age : 26,
//     },
//     {
//         id : 3,
//         name : "aquib",
//         age : 28,
//     }
// ]

  const [val,setVal]=useState([])

  function addList(){

    setVal([...val,{
      id:val.length,
      value:Math.floor(Math.random()*1000000)
    }])

  }
    
  return (
    <div>
       <h1 style={{color:'yellowgreen'}}>Learning UseStateArray</h1>
      
       {
         val.map((item)=>{
          return (   
          <li key={item.id}>{item.value}</li>
          
          )})
       }

      

      

      <button onClick={addList}>click me</button>

    </div>
  )
}

export default UseStateArray