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
import AddVariants from "./feature/variant/page/AddVariant";
import EditProduct from "./feature/variant/page/EditProduct";
import ProductDetailPage from "./feature/feature/pages/ProductDetail";
import Package from "./feature/package/page/Package";
import Profile from "./feature/profile/pages/Profile";
import ForgetPassword from "./feature/auth/components/ForgetPassword";

export const router = (user, seller) => createBrowserRouter([
    {
        path: '/login',
        element: user ? <Navigate to="/" replace /> : <Login />
    },
    {
        path: '/register',
        element: user ? <Navigate to="/" replace /> : <Register />
    },
    {
        path: '/forget-password',
        element: user ? <Navigate to="/" replace /> : <ForgetPassword />
    },
    {
        path: '/',
        element: user ? <Home /> : <Navigate to="/login" replace />
    },
    {
        path: '/profile',
        element: user ? <Profile /> : <Navigate to="/login" replace />
    },
    {
        path: '/become-seller',
        element: user?.emailVerified ? <EmailVerification /> : <Navigate to="/seller-register" replace />
    },
    {
        path: '/seller-register',
        element: user?.emailVerified ? <SellerRegistration /> : <Navigate to='/become-seller' replace />
    },
    {
        path: '/create-product',
        element: seller ? <CreateProductPage /> : <Navigate to='/become-seller' replace />
    },

    {
        path: '/dashboard',
        element: seller ? <Dashboard /> : <Navigate to="/login" replace />,
        children: [
            { index: true, element: <DashboardOverview /> },
            { path: 'products', element: <MyProducts /> },
            { path: 'orders', element: <Orders /> },
            { path: 'analytics', element: <Analytics /> },
            { path: 'settings', element: <Settings /> },
            { path: 'add-variants/:productId', element: <AddVariants /> },
            { path: 'edit-details/:productId', element: <EditProduct /> },
        ]
    },
    {
        path: '/product/:productId',
        element: user ? <ProductDetailPage /> : <Navigate to="/login" replace />
    },
    {
        path: '/package',
        element: user ? <Package /> : <Navigate to="/login" replace />
    },

]) 