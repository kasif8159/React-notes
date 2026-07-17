import React,{memo} from 'react'

function ChildA({learning}) {
    console.log("Child Component rendering");
  return (
    <div>

    </div>
  )
}

export default memo (ChildA)