import React, { useEffect, useState } from 'react'

function FetchData1() {
const [value,setValue]=useState([])

 async  function getUser(){
    const response= await fetch('https://jsonplaceholder.typicode.com/users')
    console.log(response);
    const data = await response.json();
    console.log(data);
    setValue(data)
}


useEffect( ()=>{
    getUser();
   
},[])



  return (
    <div>
        <h1>FetchData1</h1>
    
        <ul>
            {
                value &&
                value.map((item)=>{
                    console.log("Map is Running");
                    return (
                        <li key={item.id}><h2>Name : {item.name } and Email : {item.email}</h2></li>
                    )
                })
            }
        </ul>

     </div>
  )
}

export default FetchData1