import React, { useRef, useState } from 'react'

//* with use of useRef, we can directly manipulate the dom */

function Useref() {
    const [name,setName]=useState("kashif")

    const refElement=useRef("")
    console.log(refElement);

    function reset(){
        setName("");
        refElement.current.focus();
    }
    function handleUpdate(){
        refElement.current.style.color="red"
        refElement.current.value="Tausif"
    }


  return (
    <div>
         <h1> Learning Useref</h1> 
        <input ref={refElement} type="text" value={name} onChange={(e)=>setName(e.target.value)} />
        <button onClick={reset}>Reset</button>
        <button onClick={handleUpdate}>update</button>


    </div>
  )
}

export default Useref