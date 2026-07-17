import React, { useEffect, useState } from 'react'
import './Registerform.css'

function Registerform() {
    const data={name:"",email:"",password:""}
    const [inputData,setInputData]=useState(data)
    const [flag,setFlag]=useState(false)
    useEffect(()=>{
        console.log("registered");
    },[flag])
    function handleData(e){
        console.log(e.target.name);
        setInputData({...inputData,[e.target.name]:e.target.value})
        // console.log(inputData);

    }
    function handleSubmit(e){
        e.preventDefault();
        if(!inputData.name || !inputData.email || !inputData.password){
            alert("Please Fill The Data")
        }
        else{
            setFlag(true)
        }
    }


  return (
    <>
        <pre>
            {(flag) ? <h1>Hello {inputData.name}, You Have Registered.</h1> :"" }
        </pre>
       <form className="container" onSubmit={handleSubmit}>
        <div className='header'>
            <h1>Registeration Form</h1>
        </div>
        <div>
            <input type="text" placeholder='Enter Your Name' name='name' value={inputData.name} onChange={handleData} />
        </div>
        <div>
            <input type="email" placeholder='Enter Your email' name='email' value={inputData.email} onChange={handleData} />
        </div>
        <div>
            <input type="text" placeholder='Enter Your Password' name='password' value={inputData.password} onChange={handleData} />
        </div> <br />
        <div>
            <button type='submit'>Submit</button>
        </div>
        

       </form>
    </>
  )
}

export default Registerform