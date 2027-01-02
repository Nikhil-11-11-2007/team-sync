import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../../features/auth/ui/pages/Login'
import Register from '../../features/auth/ui/pages/Register'
import DashBoardLayout from '../layouts/DashBoardLayout'
import Home from '../../features/dashboard/ui/pages/Home'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { currentLoggedEmploy } from '../../features/auth/state/auth/authAction'
import ProtectedRoutes from '../protectedRoutes/ProtectedRoutes'
import { PublicRoutes } from '../protectedRoutes/PublicRoutes'

const AppRoutes = () => {

    let dispatch = useDispatch()

    useEffect(() => {
        (
            () => {
                dispatch(currentLoggedEmploy())
            }
        )()
    }, [])

    const router = createBrowserRouter([
        {
            path: "/",
            element: <PublicRoutes />,
            children: [
                {
                    path: "",
                    element: <AuthLayout />,
                    children: [
                        {
                            path: "",
                            element: <Login />
                        },
                        {
                            path: "register",
                            element: <Register />
                        }
                    ]
                }
            ]

        },

        {
            path: "/home",
            element: <ProtectedRoutes />,
            children: [
                {
                    path: "",
                    element: <DashBoardLayout />,
                    children: [
                        {
                            path: "",
                            element: <Home />
                        }
                    ]
                }
            ]
        }
    ])
    return <RouterProvider router={router} />
}

export default AppRoutes