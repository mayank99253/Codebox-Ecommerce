import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./feature/auth/page/Login"
import Register from "./feature/auth/page/Register"
import Home from "./pages/Home";
import PhoneVerify from "./components/PhoneVerify";
import EmailVerification from "./feature/seller/pages/EmailVerification";
import Dashboard from "./pages/Dashboard";
import SellerRegistration from "./feature/seller/pages/SellerRegistraion";
import CreateProductPage from "../app/feature/product/pages/CreateProduct"
import DashboardOverview from "./components/pages/DashboardOverview";
import MyProducts from "./feature/product/pages/MyProducts";
import Settings from "./components/pages/Settings";
import Analytics from "./components/pages/Analytics";
import Orders from "./components/pages/Orders";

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
        path: '/create-product',
        element: seller ? <CreateProductPage /> : <Navigate to='/become-seller'replace /> 
    },
    
    {
    path: '/dashboard',
    // Protect route if needed: check if seller exists
    element: seller ? <Dashboard /> : <Navigate to="/login" replace />,
    children: [
      {
        index: true, // Default view when accessing /dashboard directly
        element: <DashboardOverview />
      },
      {
        path : '/dashboard/products', // Default view when accessing /dashboard directly
        element: <MyProducts />
      },
      {
        path : '/dashboard/orders', // Default view when accessing /dashboard directly
        element: <Orders />
      },
      {
        path : '/dashboard/analytics', // Default view when accessing /dashboard directly
        element: <Analytics />
      },
      {
        path : '/dashboard/settings', // Default view when accessing /dashboard directly
        element: <Settings />
      },
    ]}
]) 