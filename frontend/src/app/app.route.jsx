import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./feature/auth/page/Login"
import Register from "./feature/auth/page/Register"
import Home from "./pages/Home";
import PhoneVerify from "./components/PhoneVerify";
import EmailVerification from "./feature/seller/pages/EmailVerification";
import Dashboard from "./pages/Dashboard";
import SellerRegistration from "./feature/seller/pages/SellerRegistraion";

export const router = (user , seller) => createBrowserRouter([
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
    {
        path: '/become-seller',
        element: user?.emailVerified ? <EmailVerification/> : <Navigate to="/seller-register" replace />
    },
    {
        path: '/seller-register',
        element: user?.emailVerified ? <SellerRegistration /> : <Navigate to='/become-seller'replace /> 
    },
    {
        path: '/dashboard',
        element: seller ? <Dashboard/> : <Navigate to='/become-seller'replace /> 
    },

]) 