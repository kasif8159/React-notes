import { useState } from "react";

function Child({getData,name1,lName}){

    // /* Lifting state up means passing data from child to parent */
    const[name,setName]=useState();

    
    
    function submit(e){
        e.preventDefault();
       getData(name);
       
    }
    return (
     <>
        <h1 style={{color:"red"}}>Learning to pass data from {name1} to {lName} </h1>
        <form onSubmit={submit}>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />
            <button typeof="submit" >Submit</button>
        </form>
    </>
    )

}
export default Child;