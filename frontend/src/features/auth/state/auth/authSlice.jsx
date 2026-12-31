import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
    name: "auth",
    initialState: {
        employee: null,
        isLoading: false,
        isError: null
    },
    reducers: {
        addEmployee: (state, action) => {
            state.employee = action.payload;
            state.isLoading = false;
            state.isError = null
        },
        removeEmployee: (state) => {
            state.employee = null;
            state.isLoading = false;
            state.isError = null
        }
    }
})

export const {addEmployee, removeEmployee} = authSlice.actions;
export default authSlice.reducer;