import { createSlice } from "@reduxjs/toolkit"


const counterSlice=createSlice({
    name:"counter",
    initialState:{counterVal:0},
    reducers:{
        increment: (state,action) => {
            state.counterVal++
        },
        decrement: (state,action) => {
            // console.log(state,"ccccccc");
            if (state.counterVal > 0) {
                state.counterVal--
            }
        },
        reset: (state,action) => {
            state.counterVal=0
        },
        add: (state,action) => {
            // console.log(action);
            state.counterVal += Number(action.payload)
        },
        subtract: (state,action) => {
            state.counterVal -=Number(action.payload.num)
        } 

    }
})


export const counterAction=counterSlice.actions

export default counterSlice;