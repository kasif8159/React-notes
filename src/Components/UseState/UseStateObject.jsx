import React, { useState } from 'react'

function UseStateObject() {
 

  const data={
    fName: "kasif",
    lName:"iqbal",
    age:24
  }

  const[name,setName]=useState(data);

  function update(){
    setName({...name,fName:"Tausif",age:21})
  }
  return (
    <div>
        <h1 style={{color:'red'}}>Learning UseStateObject</h1>
        <h1>My FirstName is {name.fName} and LastName is {name.lName} and our age is {name.age}</h1>
        <button onClick={update} style={{backgroundColor:"green", color:"white",padding:'5px',width:'50%',borderRadius:'5px'}}>update Name</button>
    </div>
  )
}

export default UseStateObject;