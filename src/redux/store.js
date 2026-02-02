import { configureStore } from "@reduxjs/toolkit";
import  customerSlice  from "./slices/Coutomer";
const store = configureStore({
    reducer : {
        customerSlice
    }
})

export default store    