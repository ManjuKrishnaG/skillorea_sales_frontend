import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "./hooks/AuthContext"

const PublicRoute = ({ element }) => {
    const { user, loading } = useAuth()
    return user ? <Navigate to="/sales_dashboard" replace /> : <Outlet />
}

export default PublicRoute