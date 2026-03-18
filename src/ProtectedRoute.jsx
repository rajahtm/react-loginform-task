import React from 'react'
import { Navigate } from 'react-router-dom'

export const ProtectedRoute = ({children}) => {
    const Athun = localStorage.getItem("user");
    return Athun ? children : <Navigate to="/"/>;

}
