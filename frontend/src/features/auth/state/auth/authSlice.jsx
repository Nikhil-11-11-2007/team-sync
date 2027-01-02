import { createSlice } from '@reduxjs/toolkit'
import { currentLoggedEmploy, loginEmployee, registerEmployee } from './authAction';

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
        },
    },

    extraReducers: (builder) => {
        builder.addCase(loginEmployee.pending, (state) => {
            state.isLoading = true;
            state.isError = null
        })
            .addCase(loginEmployee.fulfilled, (state, action) => {
                state.employee = action.payload;
                state.isLoading = false;
                state.isError = null
            })
            .addCase(loginEmployee.rejected, (state, action) => {
                state.isLoading = false
                state.isError = action.payload || action.error.message
            })
            .addCase(currentLoggedEmploy.pending, (state) => {
                state.isLoading = true;
                state.isError = null
            })
            .addCase(currentLoggedEmploy.fulfilled, (state, action) => {
                state.employee = action.payload;
                state.isLoading = false;
                state.isError = null
            })
            .addCase(currentLoggedEmploy.rejected, (state, action) => {
                state.isLoading = false
                state.isError = action.payload || action.error.message
            })
            .addCase(registerEmployee.pending, (state) => {
                state.isLoading = true;
                state.isError = null
            })
            .addCase(registerEmployee.fulfilled, (state, action) => {
                state.employee = action.payload;
                state.isLoading = false;
                state.isError = null
            })
            .addCase(registerEmployee.rejected, (state, action) => {
                state.isLoading = false
                state.isError = action.payload || action.error.message
            })
    }
})

export const { addEmployee, removeEmployee } = authSlice.actions;
export default authSlice.reducer;