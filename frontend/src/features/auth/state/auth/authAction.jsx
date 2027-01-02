import { createAsyncThunk } from '@reduxjs/toolkit'
import { axiosInstance } from '../../../../config/axiosInstance'
export const loginEmployee = createAsyncThunk(
    "auth/login",
    async (credentials, thunkApi) => {
        try {
            let res = await axiosInstance.post("/auth/login", credentials)
            return res.data.data
        } catch (error) {
            return thunkApi.rejectWithValue(error.response?.data?.message || "Something went wrong")
        }
    }
)

export const currentLoggedEmploy = createAsyncThunk(
    "/auth/me",
    async (_, thunkApi) => {
        try {
            let res = await axiosInstance.get("/auth/me")
            console.log(res)
            return res.data.user
        } catch (error) {
            return thunkApi.rejectWithValue(error.response?.data?.message)
        }
    }
)

export const registerEmployee = createAsyncThunk(
    "auth/register",
    async (credentials, thunkApi) => {
        try {
            let res = await axiosInstance.post("/auth/register", credentials)
            return res.data.data
        } catch (error) {
            return thunkApi.rejectWithValue(error.response?.data?.message || "Something went wrong")
        }
    }
)