import { createSlice } from "@reduxjs/toolkit";

export const customerSlice = createSlice({
    name: 'customer',
    initialState: [],
    reducers: {
        createCustomer: (state, action) => {
            state = [
                ...state,
                action.payload  
            ]
           return state
        },
        deleteCustomer : (stata, action) => {
            stata.splice(action.payload, 1)
        }
    }
})

export const { createCustomer, deleteCustomer } = customerSlice.actions
export default customerSlice.reducer