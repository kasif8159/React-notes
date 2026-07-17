import axios from 'axios';
import React, { useState } from 'react'

function AxiosPost() {
    const data={fname:"",lName:""}
    const [inputData,setInputData]=useState(data);


    const handleData= (e)=>{
        setInputData({...inputData,[e.target.name]:e.target.value})

    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        axios.post("https://jsonplaceholder.typicode.com/users",inputData)
        .then((response)=>{
            console.log(response);
        })

    }
    const handleUpdate= (e)=>{
        e.preventDefault();
        axios.put("https://jsonplaceholder.typicode.com/users/1",inputData)
        .then((response)=>{
            console.log(response);
        })
    }
    const handleDelete = (e)=>{
        e.preventDefault();
    }
  return (
    <div>
        <h1>Learning Post Data means sending or saving  the data to Server</h1>
        <div>
             <label>First Name:</label>
             <input type="text" name='fName' value={inputData.fnameame} onChange={handleData} /> <br />
             <label>Last Name:</label>
             <input type="text" name='lName' value={inputData.lName} onChange={handleData} /> <br /> <br />
             <button onClick={handleSubmit} style={{backgroundColor:"green", color:"white",padding:'5px',width:'5%',borderRadius:'5px'}}>Submit</button>
             <button onClick={handleUpdate} style={{backgroundColor:"green", color:"white",padding:'5px',width:'5%',borderRadius:'5px'}}>Update</button>
             <button onClick={handleDelete} style={{backgroundColor:"green", color:"white",padding:'5px',width:'5%',borderRadius:'5px'}}>Delete</button>
        </div>


    </div>
  )
}

export default AxiosPost