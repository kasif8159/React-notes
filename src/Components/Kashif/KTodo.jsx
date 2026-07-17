import React, { useState } from 'react'

const KTodo = () => {
  
  const [task, setTask] = useState("");

  const [list, setList] = useState([]);

  const [togle, setTogle] = useState(false);

  const [oldId, setOldId] = useState("");


  function handleTask(){
   
    if(task.length > 5){

      let obj = {
        task : task,
        id : Math.random(),
        checked : false,
        time : ""
      }

      setList([...list, obj]);
      setTask("")
    }else{
      alert("please fill the task properly...")
    }
   
  }


  function deleteTask(ID){
     
    let newList = list.filter((value)=>{
        
      if(ID !== value.id){
        return value;
      }
    })
    setList(newList);
  }

  function checkHandler(ID){
    
    let newList = list.filter((value)=>{
         if(ID === value.id){
            value.checked = !value.checked;
            value.time = new Date().toLocaleTimeString();
         }

         return value
    })

    setList(newList)

  }
  function updateTask(ID){
    
    let oldDAta = list.find((value)=>{
     if(ID === value.id){
        return value
        
     }
    })
    // console.log(oldDAta);
    let oldTask = oldDAta.task;
    // console.log(oldTask);
    setTask(oldTask);
    setTogle(true);
    setOldId(ID)
  }

  function finalUpdate(){
      
    let newList = list.filter((value)=>{
      if(oldId === value.id){
         value.task = task;
      }
      return value
    })

    setList(newList);
    setTask("");
    setTogle(false)

  }


  return (
    <>
    <div  style={{color:"white", display:"flex", justifyContent:"center", alignItems:"center"}}>
      <input type="text"  placeholder='Enter task' onChange={(e)=> setTask(e.target.value)} value={task}/>

      {
         togle ?  <button onClick={ finalUpdate}   >Update Task</button> : <button onClick={handleTask}   >Add Task</button>
      }

    </div>

    <div>

    {
      list.map((value, index)=>{
         return (
           <div style={{color:"white", display:"flex", justifyContent:"center", alignItems:"center"}}>
            <input type="checkBox"
             checked={value.checked}
             onChange={ () =>  checkHandler(value.id)} 
             />
            <p style={{color : value.checked ? "green" : "red"}} >{value.task}</p>

            {
              value.checked ? <span>{value.time}</span> : null
            }
            
            <button onClick={() =>  deleteTask(value.id)}>Delete</button>
            <button onClick={() =>  updateTask(value.id)}>Update</button>
           </div>
         )
      })
    }




    </div>

    </>

  )
}

export default KTodo
