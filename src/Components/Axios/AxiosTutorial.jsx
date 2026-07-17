import axios from 'axios'
import React, { useEffect, useState } from 'react'

// This is also used for Fetching Data (GET METHOD)

function AxiosTutorial() {
    const [userData,setUserData]=useState([])
    useEffect( ()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then( (response)=>{
            console.log(response);
            setUserData(response.data)
            
        })
    },[])
  return (
    <div>
        <h1>Learning Axios including (GET, POST, PUT & DELETE, METHOD )</h1>
        {
            userData.map((data)=>{
                return(
                    <h1 key={data.id}>NAME : {data.name} and their email is {data.email}</h1>
                )
            })
        }
    </div>
  )
}

export default AxiosTutorial