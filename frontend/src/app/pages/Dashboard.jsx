import React, { useState } from 'react';
import { NavLink, Outlet, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Search,
  ArrowLeft,
  Store
} from 'lucide-react';

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { path: 'products', label: 'My Products', icon: Package },
    { path: 'orders', label: 'Orders', icon: ShoppingCart },
    { path: 'analytics', label: 'Analytics', icon: BarChart3 },
    { path: 'settings', label: 'Store Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0C0906] text-amber-50/90 flex font-sans">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#100d0a] border-r border-amber-900/20 flex flex-col justify-between shrink-0 hidden md:flex">
        <div>
          {/* Brand Logo Header */}
          <div className="h-16 flex items-center px-6 border-b border-amber-900/20">
            <Link to="/dashboard" className="flex items-center gap-2.5 group">
              <span className="p-2 bg-amber-500 text-neutral-950 rounded-xl shadow-lg shadow-amber-500/10 group-hover:scale-105 transition-transform">
                <Store className="w-5 h-5" />
              </span>
              <div className="flex flex-col">
                <span className="text-base font-extrabold text-amber-100 tracking-tight leading-none">
                  CodeBox
                </span>
                <span className="text-[10px] font-semibold text-amber-400 uppercase tracking-widest mt-1">
                  Seller Portal
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-amber-500/10 text-amber-400 font-semibold border border-amber-500/30 shadow-sm'
                        : 'text-amber-100/60 hover:text-amber-100 hover:bg-amber-500/5 border border-transparent'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-amber-400' : 'text-amber-200/40'}`} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Status */}
        <div className="p-4 m-4 rounded-xl bg-[#16120e] border border-amber-900/20 text-xs text-amber-200/50 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Store Online
          </span>
          <span className="text-[10px] bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20 font-mono">v2.4</span>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* TOP NAVBAR */}
        <header className="h-16 bg-[#100d0a]/90 backdrop-blur-md border-b border-amber-900/20 px-6 flex items-center justify-between sticky top-0 z-20">
          
          {/* Search Input */}
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-200/40" />
            <input
              type="text"
              placeholder="Search products, orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#16120e] border border-amber-900/30 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-amber-100 placeholder-amber-200/30 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500/50 transition-all"
            />
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            <Link 
              to='/' 
              className="bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium text-xs sm:text-sm px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Go Back</span>
            </Link>
          </div>
        </header>

        {/* DYNAMIC OUTLET BODY */}
        <main className="p-4 sm:p-6 md:p-8 space-y-8 overflow-y-auto flex-1 bg-[#0C0906]">
          <Outlet />
        </main>
      </div>

    </div>
  );
}