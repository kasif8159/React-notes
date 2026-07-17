import React, { useState } from 'react'
import { useEffect } from 'react'

function FetchData() {
    const [value,setValue]=useState([]);
    const [hide,setHide]=useState(false)

    // useEffect( ()=>{
    //     fetch('https://jsonplaceholder.typicode.com/users')
    //     .then((res)=>{
    //         console.log(res);
    //         return res.json()
    //     })
    //     .then( (val)=>{
    //         console.log(val);
    //         setValue(val)
    //     })
    //     .catch( (error)=>{
    //         console.log(error);
    //     })
    // },[]);

    

    function addData(){

        fetch('https://jsonplaceholder.typicode.com/users')
        .then((res)=>{
            console.log(res);
            return res.json()
        })
        .then( (val)=>{
            console.log(val);
            setValue(val)
        })
        .catch( (error)=>{
            console.log(error);
        })
        setHide(true)
    }
    function removeData(){
        setValue([])
        setHide(false)

    }



  return (
    <div>
        <h1 style={{color:'#89AA28'}}>Learning Fetching Data</h1>
        {
            hide ?  <button  onClick={removeData}  style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Hide Data</button> :   <button onClick={addData}  style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}} >Show Data</button>
            
        }
      
       

        {
            value &&
            value.map((item)=>{
                console.log("map is running");

                return(
                    <h1 key={item.id}>name: {item.name}, email:{item.email}</h1>
                )
            })
        }

    </div>
  )
}

export default FetchData