import React, { useContext } from 'react'
import ComponenetC from './ComponenetC'
import { data2 } from '../../App'

function ComponenetB() {
    const name=useContext(data2);
    console.log(name);
  return (
    <div>
        <h2>{name}</h2>
        <ComponenetC></ComponenetC>
    </div>
  )
}

export default ComponenetB