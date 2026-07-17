import React, { useState } from 'react'

function Todo2() {
    const [task,setTask]=useState("");
    const [list,setList]=useState([])
    const [toggle,setToggle]=useState(false)
    const [input,setInput]=useState("")
    const [oldId,setOldId]=useState()


    const obj1={
        task:task,
        id:Math.random(),
        checked:false,
        time:"",
        update:false
    }
    function handleTask(){
        setList([...list,obj1])
        setTask("")
    }
    function handleDelete(ID){
        let newList=list.filter((value)=>{
            if(ID!==value.id){
                return value
            }
        })
        setList(newList)

    }
    function handleCheck(ID){
        const newlist=list.filter((value)=>{
            if(ID===value.id){
                value.checked=!value.checked
                value.time= new Date().toLocaleTimeString()
            }
            return value
        })
        setList(newlist)
    }
    function handleUpdate(ID){
        let oldData=list.find((value)=>{
            if(ID===value.id){
                value.update=true
                return value
            }
        })
        let data1=oldData.task
        setInput(data1)
        setOldId(ID)
        setToggle(true)
    }
    // function handleUpdate(ID){
       
    //     if(toggle===true){
    //         finalUpdate();
    //         setToggle(false)
    //      }else{
    //         let oldData=list.find((value)=>{
    //             if(ID===value.id){
    //                 value.update=true
    //                 return value
    //             }
    //         })
    //         let data1=oldData.task
    //         setInput(data1)
    //         setOldId(ID)
    //         setToggle(true)
    //      }
        
    //  }
    
    function finalUpdate(){

        let newList=list.filter((value)=>{
            if(oldId===value.id){
                value.task=input
                value.update=false
            }
            return value
            
        })
        setList(newList)
        // setToggle(false)
    }

  return (
    <div>
        
            <input type="text" placeholder='Enter Your Task' onChange={(e)=>setTask(e.target.value)} value={task} />
            <button className='btn btn-success' onClick={handleTask}>Add Task</button>

        
        {
            list.map((value)=>{
                return(
                 <div style={{color:"white", display:"flex", justifyContent:"space-around", alignItems:"center"}} >
                    <input type="checkbox" onChange={()=>handleCheck(value.id)}/>
                    {
                        value.update ? <input type="text"  onChange={(e)=>setInput(e.target.value)} value={input} />  : <p style={{color : value.checked ? "#F14647" : "blue"}}>{value.task}</p>
                    }
                    {
                        value.checked?<span>{value.time}</span> : null
                    }
                     
                   
                    <button onClick={()=>handleDelete (value.id)}>Delete</button>
                    {
                        value.update? <button onClick={finalUpdate} className='btn btn-primary'>Update</button>  :   <button onClick={()=>handleUpdate (value.id)}>Update</button>
                    }
                    {/* {
                        <button onClick={()=>handleUpdate (value.id)}>Update</button>
                    } */}

                 </div>
                )
            })
        }
      

    </div>
  )
}

export default Todo2