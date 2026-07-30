import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  TrendingUp,
  Users,
  Star,
  MoreVertical,
  LogOut,
  ChevronRight,
  CheckCircle2,
  Clock,
  Truck
} from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample Metrics Data
  const stats = [
    { title: 'Total Revenue', value: '$12,480.00', change: '+14.2%', isPositive: true, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Total Orders', value: '384', change: '+8.1%', isPositive: true, icon: ShoppingCart, color: 'bg-indigo-50 text-indigo-600' },
    { title: 'Active Products', value: '42', change: '+3 new', isPositive: true, icon: Package, color: 'bg-blue-50 text-blue-600' },
    { title: 'Store Rating', value: '4.9 / 5.0', change: '-0.1', isPositive: false, icon: Star, color: 'bg-amber-50 text-amber-600' },
  ];

  // Sample Orders Data
  const recentOrders = [
    { id: '#ORD-9482', customer: 'Alex Johnson', item: 'React Developer Starter Kit', price: '$49.00', status: 'Completed', date: '2 mins ago' },
    { id: '#ORD-9481', customer: 'Sarah Miller', item: 'Tailwind Dashboard UI Pack', price: '$89.00', status: 'Processing', date: '15 mins ago' },
    { id: '#ORD-9480', customer: 'David Chen', item: 'Node.js Microservices Course', price: '$129.00', status: 'Completed', date: '1 hour ago' },
    { id: '#ORD-9479', customer: 'Emma Watson', item: 'TypeScript Masterclass', price: '$39.00', status: 'Pending', date: '3 hours ago' },
    { id: '#ORD-9478', customer: 'Michael Brown', item: 'Vue 3 Boilerplate Template', price: '$59.00', status: 'Completed', date: '5 hours ago' },
  ];

  // Status Badge Styling Helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"><CheckCircle2 className="w-3.5 h-3.5" /> Completed</span>;
      case 'Processing':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><Truck className="w-3.5 h-3.5" /> Processing</span>;
      case 'Pending':
        return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800"><Clock className="w-3.5 h-3.5" /> Pending</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between shrink-0 hidden md:flex">
        <div>
          {/* Brand Logo */}
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <span className="p-1.5 bg-indigo-600 text-white rounded-lg">
                <Package className="w-5 h-5" />
              </span>
              CodeBox <span className="text-xs font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">Seller</span>
            </h1>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {[
              { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'products', label: 'My Products', icon: Package },
              { id: 'orders', label: 'Orders', icon: ShoppingCart },
              { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              { id: 'settings', label: 'Store Settings', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600 font-semibold shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100"
                alt="Seller Avatar"
                className="w-9 h-9 rounded-full object-cover border border-slate-200"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-semibold text-slate-800 truncate">Jane Doe</p>
                <p className="text-xs text-slate-500 truncate">seller@codebox.com</p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-red-600 transition-colors p-1.5 rounded-lg hover:bg-red-50">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* TOP NAVBAR */}
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-10">
          {/* Search Input */}
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search products, orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-slate-500 hover:text-slate-800 rounded-xl hover:bg-slate-100 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-600 rounded-full ring-2 ring-white"></span>
            </button>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm px-4 py-2 rounded-xl shadow-sm shadow-indigo-600/20 flex items-center gap-2 transition-all">
              <Plus className="w-4 h-4" />
              Add Product
            </button>
          </div>
        </header>

        {/* DASHBOARD BODY */}
        <main className="p-6 md:p-8 space-y-8 overflow-y-auto">
          
          {/* Welcome Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200/60">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Seller Dashboard</h2>
              <p className="text-slate-500 text-sm mt-0.5">Welcome back, Jane! Here's what's happening with your store today.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
                Last updated: Just now
              </span>
            </div>
          </div>

          {/* METRICS / STATS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.title}</span>
                    <div className={`p-2 rounded-xl ${stat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-slate-900">{stat.value}</span>
                    <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                      {stat.isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                      {stat.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TWO COLUMN SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Recent Orders Table (Takes 2 Columns) */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">Recent Sales</h3>
                  <p className="text-xs text-slate-500">Latest transactions from your products</p>
                </div>
                <button className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-400 border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-3.5">Order ID</th>
                      <th className="px-6 py-3.5">Customer</th>
                      <th className="px-6 py-3.5">Product</th>
                      <th className="px-6 py-3.5">Amount</th>
                      <th className="px-6 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {recentOrders.map((order, i) => (
                      <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                        <td className="px-6 py-4 font-semibold text-indigo-600">{order.id}</td>
                        <td className="px-6 py-4 font-medium text-slate-900">{order.customer}</td>
                        <td className="px-6 py-4 text-slate-600">{order.item}</td>
                        <td className="px-6 py-4 font-bold text-slate-900">{order.price}</td>
                        <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Overview / Top Performing Products (1 Column) */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <h3 className="font-bold text-slate-900 text-lg">Top Products</h3>
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-4">
                  {[
                    { name: 'React Starter Kit', sales: '142 sales', revenue: '$6,958' },
                    { name: 'Tailwind Dashboard', sales: '98 sales', revenue: '$8,722' },
                    { name: 'Node.js Microservices', sales: '64 sales', revenue: '$8,256' },
                  ].map((prod, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                      <div>
                        <p className="text-sm font-bold text-slate-800">{prod.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{prod.sales}</p>
                      </div>
                      <span className="text-sm font-extrabold text-indigo-600">{prod.revenue}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Promotional CTA Box */}
              <div className="mt-6 p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-center">
                <p className="text-xs font-semibold text-indigo-800 uppercase tracking-wider">Seller Tip</p>
                <p className="text-xs text-indigo-600 mt-1">
                  Adding video previews to your digital products increases conversion rates by up to 28%!
                </p>
              </div>
            </div>

          </div>

        </main>
      </div>

    </div>
  );
}