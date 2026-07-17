import React,{memo} from 'react'

function Memo1({data}) {
    console.log(" Child Memo1 Rendering",data);
  return (
    <div>
        <h4>Memo 1 Child Component</h4>
    </div>
  )
}

export default memo (Memo1);  // yaha pe hmlog memo me wrap kr deye h