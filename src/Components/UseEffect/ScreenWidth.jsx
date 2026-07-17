import React, { useEffect } from 'react'
import { useState } from 'react'

function ScreenWidth() {
    const [width,setWidth]=useState(window.screen.width)

    function actualWidth(){
        console.log("add event "+window.innerWidth);
        setWidth(window.innerWidth);
    }


    useEffect( ()=>{
        window.addEventListener("resize",actualWidth)

        return ()=>{
            console.log("Remove event");
            window.removeEventListener("resize",actualWidth) // /* this is a cleanup code */
        }
    })



  return (
    <div>
        <p>the actual width of screen is :</p>
        <h1>{width}</h1>

    </div>
  )
}

export default ScreenWidth