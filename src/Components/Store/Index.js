import { createStore } from "@reduxjs/toolkit";

const INITIAL_VALUE = {
    counter: 0,
    privacy:false
}

const counterReducer = (store = INITIAL_VALUE, action) => {
    // console.log("Action Receiver",action);
    // console.log("store Receiver",store);
    if (action.type==="INCREMENT") {
        return {...store, counter:store.counter+1}
    }else if(store.counter>0 && action.type==="DECREMENT") {
        return {...store, counter:store.counter-1}
    }else if( action.type==="RESET") {
        return {...store, counter:INITIAL_VALUE.counter}
    }else if( action.type==="ADD") {
        return {...store, counter:store.counter+Number(action.payload.num)}
    }else if( action.type==="SUBSTRACT") {
        return {...store, counter:store.counter - Number(action.payload.num)}
    }else if( action.type==="PRIVATE_MESSAGE") {
        return {...store, privacy: !store.privacy }
    }

    return store
}

const counterStore = createStore(counterReducer)

export default counterStore;

// Now we should wrap it in main file which is index.js where we wrap the app Component with <Provider> 
