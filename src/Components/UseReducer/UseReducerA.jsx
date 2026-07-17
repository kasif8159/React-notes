import React, { useReducer } from 'react'


const initialstate=0;
const reducer=(state,action)=>{
    // console.log(state);
    switch(action){
        case "increment" :
            return state+1
        case "decrement":
            return state-1
        case "rest":
            return initialstate
        default :
            return state
    }

}




function UseReducerA() {
    /* // useReducer is a react hook which is used for statemangement
    // its a alternative of useState hook
    // preferable for complex statemangement logic
    // reducer is a function which has 2 parameter one is state(current state) and action */

    const [count,dispatch]=useReducer(reducer,initialstate);




  return (
    <div>
        <h1>Learning UseReducer</h1>
        <div>
            <h1>Count :{count}</h1>
        </div>
        <button onClick={()=>dispatch("increment")} style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Increment</button>
        <button onClick={()=>dispatch("decrement")} style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Decrement</button>
        <button onClick={()=>dispatch("rest")} style={{backgroundColor:"green", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>rest</button>

    </div>
  )
}

export default UseReducerA