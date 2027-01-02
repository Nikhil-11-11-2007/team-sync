import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

export const PublicRoutes = () => {
    const { employee, isLoading } = useSelector((state) => state.auth)
    if (isLoading) return <h1>Loading...</h1>
    if (employee) return <Navigate to="/home" />
    return <Outlet />
}
