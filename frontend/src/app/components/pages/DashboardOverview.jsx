import React from 'react';
import {
  DollarSign,
  ShoppingCart,
  Package,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  MoreVertical,
  CheckCircle2,
  Clock,
  Truck
} from 'lucide-react';
import { useSelector } from 'react-redux';

export default function DashboardOverview() {

  const {user} = useSelector((s)=> s.auth)


  const stats = [
    { title: 'Total Revenue', value: '$12,480.00', change: '+14.2%', isPositive: true, icon: DollarSign, color: 'bg-emerald-50 text-emerald-600' },
    { title: 'Total Orders', value: '384', change: '+8.1%', isPositive: true, icon: ShoppingCart, color: 'bg-indigo-50 text-indigo-600' },
    { title: 'Active Products', value: '42', change: '+3 new', isPositive: true, icon: Package, color: 'bg-blue-50 text-blue-600' },
    { title: 'Store Rating', value: '4.9 / 5.0', change: '-0.1', isPositive: false, icon: Star, color: 'bg-amber-50 text-amber-600' },
  ];

  const recentOrders = [
    { id: '#ORD-9482', customer: 'Alex Johnson', item: 'React Developer Starter Kit', price: '$49.00', status: 'Completed' },
    { id: '#ORD-9481', customer: 'Sarah Miller', item: 'Tailwind Dashboard UI Pack', price: '$89.00', status: 'Processing' },
    { id: '#ORD-9480', customer: 'David Chen', item: 'Node.js Microservices Course', price: '$129.00', status: 'Completed' },
    { id: '#ORD-9479', customer: 'Emma Watson', item: 'TypeScript Masterclass', price: '$39.00', status: 'Pending' },
    { id: '#ORD-9478', customer: 'Michael Brown', item: 'Vue 3 Boilerplate Template', price: '$59.00', status: 'Completed' },
  ];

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
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-slate-200/60">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Seller Dashboard</h2>
          <p className="text-slate-500 text-sm mt-0.5">Welcome back, {user.fullname}! Here's what's happening with your store today.</p>
        </div>
        <span className="text-xs font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1.5 rounded-lg w-fit">
          Last updated: Just now
        </span>
      </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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

          <div className="mt-6 p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-center">
            <p className="text-xs font-semibold text-indigo-800 uppercase tracking-wider">Seller Tip</p>
            <p className="text-xs text-indigo-600 mt-1">
              Adding video previews to your digital products increases conversion rates by up to 28%!
            </p>
          </div>
        </div>
      </div>
    </>
  );
}