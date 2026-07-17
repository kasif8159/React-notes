import React from 'react'
import { useSearchParams } from 'react-router-dom'

function Filter() {
    const [searchParam,setSearchParam]=useSearchParams();
    const age=searchParam.get("age")
    const city=searchParam.get("city")

  return (
    <div>
        <h1>This is filter Page</h1>
        <h1>age is {age}</h1>
        <h1>city is {city}</h1>

        <input type="text" placeholder='set text in query params' onChange={(e)=>setSearchParam({text:e.target.value})} />
        <button onClick={()=>setSearchParam({age:40})}>Age</button>
    </div>
  )
}

export default Filter