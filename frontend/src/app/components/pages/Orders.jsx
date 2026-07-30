import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  Filter,
  DollarSign
} from 'lucide-react';

// Sample order data for digital product sales
const initialOrders = [
  {
    id: '#ORD-9482',
    customerName: 'Alex Johnson',
    customerEmail: 'alex.j@devmail.io',
    productTitle: 'SaaS Engine - React & Node Boilerplate',
    amount: 49.00,
    currency: 'USD',
    status: 'Completed',
    date: 'July 30, 2026',
    time: '05:32 PM',
  },
  {
    id: '#ORD-9481',
    customerName: 'Sarah Miller',
    customerEmail: 'sarah.m@coders.dev',
    productTitle: 'Tailwind UI Admin Dashboard Template',
    amount: 29.00,
    currency: 'USD',
    status: 'Processing',
    date: 'July 30, 2026',
    time: '04:15 PM',
  },
  {
    id: '#ORD-9480',
    customerName: 'David Chen',
    customerEmail: 'david.chen@techcorp.com',
    productTitle: 'Node.js Microservices Starter Kit',
    amount: 89.00,
    currency: 'USD',
    status: 'Completed',
    date: 'July 29, 2026',
    time: '11:20 AM',
  },
  {
    id: '#ORD-9479',
    customerName: 'Emma Watson',
    customerEmail: 'emma.w@designlabs.io',
    productTitle: 'AI Chatbot UI Widget - React',
    amount: 19.00,
    currency: 'USD',
    status: 'Pending',
    date: 'July 29, 2026',
    time: '09:05 AM',
  },
  {
    id: '#ORD-9478',
    customerName: 'Michael Brown',
    customerEmail: 'm.brown@fullstack.dev',
    productTitle: 'SaaS Engine - React & Node Boilerplate',
    amount: 49.00,
    currency: 'USD',
    status: 'Cancelled',
    date: 'July 28, 2026',
    time: '02:45 PM',
  },
];

export default function OrdersPage() {
  const [orders, setOrders] = useState(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Filter logic based on search input & selected tab
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.productTitle.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatus === 'All' || order.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  // Handler to update status dynamically
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    setActiveMenuId(null);
  };

  // Helper badge builder
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Completed
          </span>
        );
      case 'Processing':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
            <Truck className="w-3.5 h-3.5 text-blue-600" /> Processing
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3.5 h-3.5 text-amber-600" /> Pending
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
            <XCircle className="w-3.5 h-3.5 text-rose-600" /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Store Orders <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 border border-indigo-100">{orders.length} Total</span>
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">
            Monitor product purchases, download access, and order statuses.
          </p>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Total Sales</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{orders.length}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Completed</p>
          <p className="text-xl font-bold text-emerald-600 mt-1">
            {orders.filter((o) => o.status === 'Completed').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Processing</p>
          <p className="text-xl font-bold text-blue-600 mt-1">
            {orders.filter((o) => o.status === 'Processing').length}
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-400 uppercase">Pending</p>
          <p className="text-xl font-bold text-amber-600 mt-1">
            {orders.filter((o) => o.status === 'Pending').length}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by ID, customer or product..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {['All', 'Completed', 'Processing', 'Pending', 'Cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                selectedStatus === status
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      {filteredOrders.length > 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-400 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Order Details</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Product Purchased</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Order ID & Time */}
                    <td className="px-6 py-4">
                      <p className="font-bold text-indigo-600">{order.id}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {order.date} • {order.time}
                      </p>
                    </td>

                    {/* Customer Info */}
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">{order.customerName}</p>
                      <p className="text-xs text-slate-500">{order.customerEmail}</p>
                    </td>

                    {/* Product */}
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800 max-w-xs truncate">
                        {order.productTitle}
                      </p>
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4 font-bold text-slate-900">
                      ${order.amount.toFixed(2)}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">{getStatusBadge(order.status)}</td>

                    {/* Actions Menu */}
                    <td className="px-6 py-4 text-right relative">
                      <button
                        onClick={() =>
                          setActiveMenuId(activeMenuId === order.id ? null : order.id)
                        }
                        className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {activeMenuId === order.id && (
                        <div className="absolute right-6 top-12 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1 text-left">
                          <p className="px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                            Update Status
                          </p>
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Completed')}
                            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Mark Completed
                          </button>
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Processing')}
                            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                          >
                            <Truck className="w-3.5 h-3.5 text-blue-600" /> Mark Processing
                          </button>
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                            className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 border-t border-slate-100"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Cancel Order
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>Showing {filteredOrders.length} of {orders.length} orders</span>
            <div className="flex items-center gap-2">
              <button disabled className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 disabled:opacity-50">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button disabled className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-400 disabled:opacity-50">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3">
            <ShoppingCart className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No orders found</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            No customer orders matched your search criteria or filter status.
          </p>
        </div>
      )}
    </div>
  );
}