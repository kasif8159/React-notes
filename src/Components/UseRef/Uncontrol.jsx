import React, { useRef, useState } from 'react'

// it preserve the value but do not rerender.

function Uncontrol() {
    const [show,setShow]=useState(false);
    const [data,setData]=useState([]);

    const luckyName=useRef(null);
    // console.log(luckyName);

    function submitForm(e){
        e.preventDefault();
        luckyName.current.focus();
        const name=luckyName.current.value;
        setData([...data,name]);
        console.log(data);
        name=== "" ? alert("plz fill the data") : setShow(true);
    }

  return (
    <div>
            <form action="" onSubmit={submitForm}>
                 <div>  
                     <label htmlFor="luckyName">Enter your luckyName :  </label>
                     <input type="text" ref={luckyName}  id='luckyName' />
                     <br />
                     <button>Submit</button>
                 </div>
       
                 </form>
             {/* <h2>{show ? `Your lucky name is ${luckyName.current.value}` : ""}</h2> */}

        {
         show ?   
            data.map((value,index) =>{
    
                return(
                    <div>
                    <h2 key={index}>Your Name is : {value}</h2>
                    </div>
                )
            }) :null
        }
        
       
    </div>
  )
}

export default Uncontrol