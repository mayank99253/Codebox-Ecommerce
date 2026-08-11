import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Package,
  Settings,
  ShoppingBag,
  LogOut,
  User as UserIcon,
  HistoryIcon,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../auth/hook/useAuth';

const ProfileLayout = () => {
  const { user } = useSelector((s) => s.auth);
  const { seller } = useSelector((s) => s.seller);
  const { handleLogout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { path: '/profile', label: 'Overview', icon: UserIcon, end: true },
    { path: 'update-profile', label: 'Update Profile', icon: Settings },
    { path: 'order-history', label: 'Order History', icon: HistoryIcon },
    { path: 'become-seller', label: 'Become Seller', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen bg-[#0C0906] text-zinc-300 font-sans flex flex-col md:flex-row">

      {/* SIDEBAR */}
      <aside className="w-full md:w-64 md:h-screen md:sticky md:top-0 bg-[#14100b] border-r border-amber-950/30 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand Logo */}
          <div className="h-16 flex items-center px-6 border-b border-amber-950/30">
            <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <span className="p-1.5 bg-amber-600/20 text-amber-500 border border-amber-500/30 rounded-lg">
                <Package className="w-5 h-5" />
              </span>
              CodeBox{' '}
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {user?.role === 'seller' ? 'Seller' : 'Buyer'}
              </span>
            </h1>
          </div>

          {/* Dynamic Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                      isActive
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold'
                        : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`w-5 h-5 ${
                          isActive ? 'text-amber-400' : 'text-zinc-500'
                        }`}
                      />
                      {item.label}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-amber-950/30">
          <div className="flex items-center justify-between p-3 rounded-xl bg-[#0C0906] border border-amber-950/20">
            <div className="flex items-center gap-3 overflow-hidden">
              <img
                src={user?.avatar || '/avatar.jpg'}
                alt={user?.fullname || 'User'}
                className="w-9 h-9 rounded-full object-cover border border-amber-500/30 shrink-0"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.fullname || 'Jane Doe'}
                </p>
                <p className="text-xs text-zinc-400 truncate">
                  {user?.email || 'seller@codebox.com'}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="text-zinc-400 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-red-500/10 shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-4 md:p-10 flex flex-col items-center">
        {/* Top Action Bar (Clean Header for Go Back) */}
        <div className="w-full max-w-4xl flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/')} // Or navigate(-1) to go to previous page in browser history
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-amber-300/90 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-500/50 transition-all duration-200 active:scale-95 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-400" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Outlet Wrapper */}
        <div className="w-full max-w-4xl bg-[#14100b] border border-amber-950/30 rounded-2xl p-6 md:p-8 shadow-2xl">
          <Outlet />
        </div>
      </main>

    </div>
  );
};

export default ProfileLayout;