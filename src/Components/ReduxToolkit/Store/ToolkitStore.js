import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slice/counterSlice";
import privacySlice from "../slice/privacySlice";








const counterStoreToolkit = configureStore({reducer:{
    counter:counterSlice.reducer,
    privacy:privacySlice.reducer
}})


export default counterStoreToolkit;
