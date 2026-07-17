import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { counterAction } from './slice/counterSlice'
import { privacyAction } from './slice/privacySlice'

function ToolkitCounter() {
    const [number, setNumber]=useState("")

    const inputElement=useRef()
    // console.log(inputElement,"ppp");

    const {counterVal}=useSelector((store)=>store.counter) // jb jb counter change huga useSelector call huga, we use useSelector in place of subscriber see redux folder code in desktop
    const privacy=useSelector((store)=>store.privacy)
    const dispatch =useDispatch()


    function handleIncrement(){
        dispatch(counterAction.increment())
    }

    function handledecrement(){
        dispatch(counterAction.decrement())
    }

    function handleAdd(){
        dispatch(counterAction.add(number))
        setNumber("")
    }

    function handleSubstract(){
        // Here we will use useRef() hook instead of useState and we will get the value from input with the help of useRef() Hook.
        dispatch(counterAction.subtract({
            num:inputElement.current.value
        }))
        // inputElement.current.value="";
        setNumber("")
    }

  return (
    <>
        <div className="px-4 py-5 my-5 text-center">
                    <h1 className="display-5 fw-bold">Counter</h1>
                    <div className="col-lg-6 mx-auto">
                        {
                        privacy ?<h3 className=" mb-4">Counter is Private !!!!!!</h3> : <h3 className=" mb-4">Current Value:{counterVal}</h3>
                        }
                        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
                            <button type="button" onClick={handleIncrement} className="btn btn-primary btn-lg px-4 gap-3">Increment</button>
                            <button type="button" onClick={handledecrement} className="btn btn-outline-secondary btn-lg px-4">decrement</button>
                            <button type="button" onClick={()=>dispatch(counterAction.reset())} className="btn btn-outline-danger btn-lg px-4">Reset</button>
                            <button type="button" onClick={()=>dispatch(privacyAction.toggle())} className="btn btn-success btn-lg px-4">Private Toggle</button>
                        </div>

                        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center mt-5">
                            <input type="number" placeholder='Enter Number' value={number} onChange={(e)=>setNumber(e.target.value)} ref={inputElement} />
                            <button type="button" className="btn btn-info btn-lg px-4" onClick={handleAdd}>Add</button>
                            <button type="button" onClick={handleSubstract} className="btn btn-warning btn-lg px-4">Substract</button>
                        </div>
                    </div>
            </div>
    </>
  )
}

export default ToolkitCounter