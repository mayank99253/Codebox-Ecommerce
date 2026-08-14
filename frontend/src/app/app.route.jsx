import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "./feature/auth/page/Login"
import Register from "./feature/auth/page/Register"
import Home from "./pages/Home";
import PhoneVerify from "./components/PhoneVerify";
import EmailVerification from "./feature/seller/pages/EmailVerification";
import Dashboard from "./pages/Dashboard";
import SellerRegistration from "./feature/seller/pages/SellerRegistraion";
import CreateProductPage from "../app/feature/product/pages/CreateProduct"
import DashboardOverview from "./feature/seller/shared/DashboardOverview";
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
import ProfileOverview from "./feature/profile/shared/ProfileOverview";
import BecomeSeller from "./feature/profile/shared/BecomeSeller";
import UpdateProfile from "./feature/profile/shared/UpdateProfile";
import TrackOrder from "./feature/order/pages/TrackOrder";
import StoreDetail from "./feature/feature/pages/StoreDetail";
import HistoryOrder from "./feature/profile/shared/HistoryOrder";
import SearchSection from "./components/Home/SearchSection";
import UploadProduct from "./feature/storage/pages/UploadProduct";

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
        path: '/search-product',
        element: user ? <SearchSection /> : <Navigate to="/login" replace />
    },
    {
        path: '/track-orders',
        element: user ? <TrackOrder /> : <Navigate to="/login" replace />
    },
    {
        path: '/profile',
        element: user ? <Profile /> : <Navigate to="/login" replace />,
        children: [
            { index: true, element: <ProfileOverview /> },
            { path: 'become-seller', element: <BecomeSeller /> },
            { path: 'update-profile', element: <UpdateProfile /> },
            { path: 'order-history', element: <HistoryOrder /> }
        ]
    },
    {
        path: '/apply-seller',
        element: user?.role === 'buyer' ? <EmailVerification /> : <Navigate to="/seller-register" replace />
    },
    {
        path: '/seller-register',
        element: user?.role ==="seller" ? <SellerRegistration /> : <Navigate to='/apply-seller' replace />
    },
    {
        path: '/create-product',
        element: seller ? <CreateProductPage /> : <Navigate to='/apply-seller' replace />
    },

    {
        path: '/dashboard',
        element: seller ? <Dashboard /> : <Navigate to="/login" replace />,
        children: [
            { index: true, element: <DashboardOverview /> },
            { path: 'products', element: <MyProducts /> },
            { path: 'add-variants/:productId', element: <AddVariants /> },
            { path: 'edit-details/:productId', element: <EditProduct /> },
            { path: 'upload-product/:productId', element: <UploadProduct /> },
            { path: 'orders', element: <Orders /> },
            { path: 'analytics', element: <Analytics /> },
            { path: 'settings', element: <Settings /> },
        ]
    },
    {
        path: '/product/:productId',
        element: user ? <ProductDetailPage /> : <Navigate to="/login" replace />
    },
    {
        path: '/store/:sellerId',
        element: user ? <StoreDetail /> : <Navigate to="/login" replace />
    },
    {
        path: '/package',
        element: user ? <Package /> : <Navigate to="/login" replace />
    },

]) 