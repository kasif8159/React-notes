import React from 'react'
import { myContext,data1 } from '../../App'


function ChildC() {

  


  return (
    <div>

      <myContext.Consumer>
        {
          (fName)=>{
            return(
              <data1.Consumer>
                {
                  (lname)=>{
                    return(
              <h1>My full Name Is {fName} {lname}</h1>

                    )
                  }
                }
              </data1.Consumer>

            )
          }
        }
      </myContext.Consumer>
      

   

        
    </div>
  )
}

export default ChildC