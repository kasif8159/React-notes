import React, { useState } from 'react'

function Practice() {
    const [task, setTask] = useState("")
    const [list, setList] = useState([])
    const [oldId, setOldId] = useState()
    const [toggle, setToggle] = useState(false)


    let obj = {
        task: task,
        id: Math.random(),
        checked: false,
        time: ""
    }

    function handleTask() {
        setList([...list, obj])
        setTask("")
    }

    function handleDelete(ID) {
        const newList = list.filter((value) => {
            // console.log(value);
            if (ID !== value.id) {
                return value
            }
        })
        setList(newList)
    }

    function handleCheck(ID){
        const newList=list.filter((value)=>{
            if(ID===value.id){
                value.checked=!value.checked
                value.time=new Date().toLocaleTimeString();
            }
            return value
        })
        setList(newList);
    }


    function handleUpdate(ID) {
        const oldData = list.find((value) => {
            if (ID === value.id) {
                // console.log(value);
                return value
            }
        })
        setTask(oldData.task);
        setToggle(true);
        setOldId(ID);
    }

    function finalUpdate(){
        const newList=list.filter((value)=>{
            if(oldId===value.id){
                value.task=task
            }
            return value
        })
        setList(newList)
        setTask("")
        setToggle(false)
    }

    return (
        <div style={{ width: "100%", height: "100%" }}>
            <h1>Todo App</h1>
            <div>
                <input type="text" onChange={(e) => setTask(e.target.value)} value={task} placeholder='Enter Your Task.....' style={{ width: "30%", padding: "5px", borderRadius: "10px" }} />
                {
                    toggle ? <button onClick={finalUpdate}
                        style={{ padding: "5px", background: "#E5989B", border: "none", color: "white", borderRadius: "9px", marginLeft: "3px" }}>Update Task</button> : <button onClick={handleTask}
                            style={{ padding: "5px", background: "#E5989B", border: "none", color: "white", borderRadius: "9px", marginLeft: "3px" }}>Add Task</button>
                }

            </div>
            <div>
                <div>
                    {
                        list &&
                        list.map((value, ind) => {
                            // console.log(value);
                            return (
                                <div key={value.id} style={{ display: "flex", justifyContent: "space-around", alignItems: "center", width: "100%" }}>
                                    <div style={{ marginLeft: "15px" }}>
                                        <input type="checkbox" checked={value.checked} onChange={()=>handleCheck(value.id)} />
                                    </div>
                                    <div style={{ width: "100%",display:"flex", flexDirection:"column",justifyContent:"space-around"}}>
                                        <h4 style={{ color: value.checked ? "green" : "blue" }}>{value.task}</h4>
                                        {
                                             value.checked ? <span>{value.time}</span>: null
                                        }
                                    </div>
                                    <div style={{ width: "100%" }}>
                                        <button onClick={() => handleDelete(value.id)} style={{ padding: "5px", background: "yellowgreen", borderRadius: "8px", marginLeft: "3px", marginTop: "5px", border: "none", color: "white" }}>Delete</button>
                                        <button onClick={() => handleUpdate(value.id)} style={{ padding: "5px", background: "yellowgreen", borderRadius: "8px", marginLeft: "30px", marginTop: "5px", border: "none", color: "white" }}>Update</button>
                                    </div>

                                </div>
                            )
                        })
                    }
                </div>

            </div>
        </div>
    )
}

export default Practice