import React from 'react'
import { useState } from 'react'

function Todo1() {
    const [task,setTask]=useState("")
    const [list,setList]=useState([])
    const [toogle,setToggle]=useState(false)
    const [oldId,setOldId]=useState()
    let obj ={
        task:task,
        id:Math.random(),
        checked:false,
        time:""
    }
    function handleTask(){
        setList([...list,obj])
        setTask("")


    }
    function handleDelete(ID){
        const newList=list.filter((value)=>{
            if(ID!==value.id){
            return value
        }

        })
        setList(newList)

    }
    function handleCheck(ID){
        let newList=list.filter((value)=>{
            if(ID===value.id){
                value.checked= !value.checked
                value.time=new Date().toLocaleTimeString();

            }
            return value

        })
        setList(newList)
        
    }
    
    function handleUpdate(ID){
        let oldData=list.find((value)=>{
            if(ID===value.id){
                return value
            }
           
        })
        let oldtask=oldData.task
        setTask(oldtask);
        setToggle(true);
        setOldId(ID)
    }
    function finalUpdate(){
        const newList=list.filter((value)=>{
            if(oldId===value.id){
                value.task=task;
            }
            return value
        })
        setList(newList)
        setTask("")
        setToggle(false)
    }
  return (
    <div>
        <div>
        <input type="text" placeholder='Enter your task' onChange={(e)=>setTask(e.target.value)} value={task} style={{backgroundColor:"white", color:"black",padding:'5px',borderRadius:'5px'}} />
        
        {
            toogle ? <button onClick={finalUpdate} style={{backgroundColor:"green", color:"white",padding:'5px',width:'7%',borderRadius:'5px'}}>Update</button> : <button onClick={handleTask} style={{backgroundColor:"green", color:"white",padding:'5px',width:'7%',borderRadius:'5px'}}>Add Task</button>
        }
        </div>
        {
            list.map((value,index)=>{
                // console.log(value);
                return(
                <div style={{color:"black", display:"flex", justifyContent:"space-around", alignItems:"center", width:"100%"}}>
                    <input type="checkBox" checked={value.checked} onChange={()=> handleCheck(value.id)} />
                    <p style={{color : value.checked ? "green" : "blue"}}>{value.task}</p>
                    {
                        value.checked ? <span>{value.time}</span>: null
                    }
                    <button onClick={ ()=>handleDelete(value.id) } style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'4%',borderRadius:'5px'}}>Delete</button>
                    <button onClick={ ()=>handleUpdate(value.id) } style={{backgroundColor:"#F14647", color:"white",padding:'5px',width:'4%',borderRadius:'5px'}}>Upadte</button>
                    
                </div>
                    
                )
            })
        }
    </div>
  )
}

export default Todo1

