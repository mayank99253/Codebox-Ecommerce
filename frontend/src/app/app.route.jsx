import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./feature/auth/page/Login"
import Register from "./feature/auth/page/Register"
import Home from "./pages/Home";

export const router = (user) => createBrowserRouter([
    {
        path: '/login',
        element: user ? <Navigate to="/" replace /> : <Login />
    },
    {
        path: '/register',
        element: user ? <Navigate to="/" replace /> : <Register />
    },
    {
        path: '/',
        element: user ? <Home /> : <Navigate to="/login" replace />
    },

]) 