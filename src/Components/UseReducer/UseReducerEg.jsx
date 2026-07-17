import React, { useReducer } from 'react'
const initialstate={
  data:[],
  loading:false,
  error:null
}
function reducer(state,action){
  console.log(state,action);
  switch(action.type){
    case 'Fetch_data_start': 
      return {...state,loading:true}
    case 'Fetch_Data_Success':
      return {loading:false,error:null,data:action.payLoad}
    case 'Fetch_Data_Failure':
      return {...state,loading:false,error:action.payLoad}
  }

}

function UseReducerEg() {
    const [state,dispatch]=useReducer(reducer,initialstate)




const fetchData= async ()=>{
 
  try{

    dispatch({type:'Fetch_data_start'})
    const res=await fetch('https://jsonplaceholder.typicode.com/users');
    const data= await res.json();
    // console.log(data);
    dispatch({type:'Fetch_Data_Success',payLoad:data})

  } catch(error){
    dispatch({type:'Fetch_Data_Failure',payLoad:error.message});

  }

}

  return (
    <div>
        <h1>UseReducer Example, We will Use Fetching Data </h1>
        <button onClick={fetchData} style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'10%',borderRadius:'5px'}}>Fetch data</button>
        
        {
          state.data.map((value,index)=>{
              return(
                <h1 key={value.id}>{value.username}</h1>
              )
          })
        }
      
    </div>
  )
}

export default UseReducerEg