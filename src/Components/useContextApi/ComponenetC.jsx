import React, { useContext } from 'react'
import { data2,data3 } from '../../App';

function ComponenetC() {
    const fName=useContext(data2);
    const lName=useContext(data3);
  return (
    <div>
        <h1>Learning useContextApi</h1>
        <h1>My full Name is {fName} {lName}</h1>
    </div>
  )
}

export default ComponenetC