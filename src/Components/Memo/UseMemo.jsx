import React, { useMemo, useState } from 'react'

function UseMemo() {
    const [add,setAdd]=useState(0);
    const [minus,setMinus]=useState(100);

    // function multiply(){
    //     console.log("*************rendering***********************"); /* substract krne pr v ye method call hu raha h isi ko door krne k leye useMemo use krte h */
    //     return add*10                                                    /* usememo unnecessary rendering ko rokta h jisse app ka performence acha huta h */
    // }

    const multiply=useMemo( function into(){
        console.log("*************rendering***********************");
        return add*10;
    },[add]);
  return (
    <div>
        <h1>Learning UseMemo </h1>
        {multiply} <br />
        <button onClick={ ()=>setAdd(add+1) }>Addition</button>
        {add} <br />
        <button onClick={ ()=>setMinus(minus-1) }>Substraction</button>
        {minus}
    </div>
  )
}

export default UseMemo
